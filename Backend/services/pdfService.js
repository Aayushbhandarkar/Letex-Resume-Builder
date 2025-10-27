const puppeteer = require('puppeteer');

class PDFService {
  constructor() {
    this.browser = null;
  }

  async initialize() {
    if (!this.browser) {
      this.browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });
    }
  }

  async generateResumePDF(resumeData, templateName = 'modern') {
    try {
      console.log(`🎯 Generating ${templateName} Professional Resume...`);
      console.log('Resume Data:', JSON.stringify(resumeData, null, 2)); // Debug log
      
      await this.initialize();
      const page = await this.browser.newPage();
      
      let htmlContent;
      switch(templateName) {
        case 'executive':
          htmlContent = this.generateExecutiveHTML(resumeData);
          break;
        case 'creative':
          htmlContent = this.generateCreativeHTML(resumeData);
          break;
        case 'technical':
          htmlContent = this.generateTechnicalHTML(resumeData);
          break;
        case 'corporate':
          htmlContent = this.generateCorporateHTML(resumeData);
          break;
        default:
          htmlContent = this.generateModernHTML(resumeData);
      }
      
      await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
      
      const pdfBuffer = await page.pdf({
        format: 'A4',
        printBackground: true,
        margin: {
          top: '12mm',
          right: '12mm',
          bottom: '12mm',
          left: '12mm'
        }
      });

      await page.close();
      console.log(`✅ ${templateName} Resume Generated Successfully!`);
      return pdfBuffer;

    } catch (error) {
      console.error('PDF generation failed:', error);
      throw new Error(`PDF generation failed: ${error.message}`);
    }
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }

  // ==================== MODERN TEMPLATE ====================
  generateModernHTML(resumeData) {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Professional Resume - ${resumeData.personalInfo.name}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'Inter', 'Segoe UI', sans-serif;
            line-height: 1.5; 
            color: #2d3748;
            background: #ffffff;
            font-size: 10.5pt;
            font-weight: 400;
        }
        .resume {
            max-width: 210mm;
            min-height: 297mm;
            margin: 0 auto;
            padding: 15mm;
        }
        
        /* Header */
        .header {
            text-align: center;
            margin-bottom: 20pt;
            padding-bottom: 15pt;
            border-bottom: 1.5pt solid #4a5568;
        }
        .name {
            font-size: 22pt;
            font-weight: 700;
            color: #1a202c;
            margin-bottom: 6pt;
            letter-spacing: 0.5pt;
        }
        .professional-title {
            font-size: 13pt;
            color: #4a5568;
            font-weight: 500;
            margin-bottom: 10pt;
        }
        .contact-info {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 15pt;
            font-size: 9.5pt;
            color: #718096;
        }
        .contact-link {
            color: #718096;
            text-decoration: none;
            display: flex;
            align-items: center;
            gap: 4pt;
        }
        
        /* Professional Summary */
        .summary-section {
            background: #f8fafc;
            padding: 12pt;
            border-radius: 8pt;
            margin-bottom: 16pt;
            border-left: 4pt solid #4a5568;
        }
        .summary-text {
            font-size: 10.5pt;
            color: #4a5568;
            line-height: 1.5;
            text-align: justify;
        }
        
        /* Sections */
        .section {
            margin-bottom: 16pt;
        }
        .section-title {
            font-size: 12pt;
            font-weight: 700;
            color: #2d3748;
            text-transform: uppercase;
            letter-spacing: 1pt;
            margin-bottom: 10pt;
            padding-bottom: 4pt;
            border-bottom: 1pt solid #e2e8f0;
        }
        
        /* Experience */
        .experience-item {
            margin-bottom: 14pt;
        }
        .experience-header {
            display: flex;
            justify-content: space-between;
            margin-bottom: 6pt;
        }
        .company-name {
            font-weight: 700;
            font-size: 11pt;
            color: #1a202c;
        }
        .job-title {
            font-weight: 600;
            font-size: 10.5pt;
            color: #4a5568;
            margin-top: 2pt;
        }
        .duration {
            font-size: 9.5pt;
            color: #718096;
            font-weight: 500;
        }
        .bullet-points {
            padding-left: 12pt;
        }
        .bullet-point {
            font-size: 10pt;
            color: #4a5568;
            margin-bottom: 4pt;
            line-height: 1.4;
            position: relative;
        }
        .bullet-point::before {
            content: "•";
            color: #4a5568;
            font-weight: bold;
            position: absolute;
            left: -8pt;
        }
        
        /* Education */
        .education-item {
            margin-bottom: 12pt;
        }
        .education-header {
            display: flex;
            justify-content: space-between;
            margin-bottom: 4pt;
        }
        .school-name {
            font-weight: 700;
            font-size: 11pt;
            color: #1a202c;
        }
        .degree {
            font-weight: 600;
            font-size: 10.5pt;
            color: #4a5568;
            margin-top: 2pt;
        }
        
        /* Skills */
        .skills-list {
            display: flex;
            flex-wrap: wrap;
            gap: 6pt;
        }
        .skill-item {
            background: #f7fafc;
            padding: 3pt 8pt;
            border-radius: 12pt;
            font-size: 9.5pt;
            color: #4a5568;
            border: 1pt solid #e2e8f0;
        }
        
        /* Project Links */
        .project-links {
            display: flex;
            gap: 12pt;
            margin-top: 4pt;
        }
        .project-link {
            display: flex;
            align-items: center;
            gap: 4pt;
            font-size: 9pt;
            color: #4a5568;
            text-decoration: none;
        }
    </style>
</head>
<body>
    <div class="resume">
        ${this.generateModernHeader(resumeData)}
        ${this.generateProfessionalSummary(resumeData)}
        ${this.generateWorkExperience(resumeData)}
        ${this.generateEducation(resumeData)}
        ${this.generateSkills(resumeData)}
        ${this.generateProjects(resumeData)}
        ${this.generateCertifications(resumeData)}
        ${this.generateLanguages(resumeData)}
    </div>
</body>
</html>`;
  }

  // ==================== EXECUTIVE TEMPLATE ====================
  generateExecutiveHTML(resumeData) {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Executive Resume - ${resumeData.personalInfo.name}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'Georgia', 'Times New Roman', serif;
            line-height: 1.4; 
            color: #333;
            background: #ffffff;
            font-size: 11pt;
        }
        .resume {
            max-width: 210mm;
            min-height: 297mm;
            margin: 0 auto;
            padding: 20mm;
        }
        
        .header {
            text-align: center;
            margin-bottom: 25pt;
            padding-bottom: 20pt;
            border-bottom: 2pt solid #8b7355;
        }
        .name {
            font-size: 24pt;
            font-weight: 400;
            color: #000;
            margin-bottom: 8pt;
            letter-spacing: 1pt;
            font-family: 'Times New Roman', serif;
        }
        .professional-title {
            font-size: 14pt;
            color: #666;
            font-style: italic;
            margin-bottom: 12pt;
        }
        .contact-info {
            font-size: 10pt;
            color: #666;
            line-height: 1.6;
        }
        .contact-link {
            color: #666;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 4pt;
        }
        
        /* Professional Summary */
        .summary-section {
            background: #f9f9f9;
            padding: 15pt;
            border-radius: 4pt;
            margin-bottom: 18pt;
            border: 1pt solid #e0e0e0;
            font-style: italic;
        }
        .summary-text {
            font-size: 11pt;
            color: #555;
            line-height: 1.5;
            text-align: center;
        }
        
        .section {
            margin-bottom: 18pt;
        }
        .section-title {
            font-size: 12pt;
            font-weight: 700;
            color: #000;
            text-transform: uppercase;
            letter-spacing: 1.5pt;
            margin-bottom: 12pt;
            border-bottom: 1pt solid #ccc;
            padding-bottom: 4pt;
        }
        
        .experience-item {
            margin-bottom: 14pt;
        }
        .experience-header {
            display: flex;
            justify-content: space-between;
            margin-bottom: 6pt;
        }
        .company-name {
            font-weight: 700;
            font-size: 11pt;
            color: #000;
        }
        .job-title {
            font-weight: 600;
            font-size: 10.5pt;
            color: #666;
            margin-top: 2pt;
        }
        .duration {
            font-size: 9.5pt;
            color: #888;
            font-weight: 500;
        }
        .bullet-points {
            padding-left: 12pt;
        }
        .bullet-point {
            font-size: 10pt;
            color: #555;
            margin-bottom: 4pt;
            line-height: 1.4;
            position: relative;
        }
        .bullet-point::before {
            content: "•";
            color: #8b7355;
            font-weight: bold;
            position: absolute;
            left: -8pt;
        }
        
        .project-links {
            display: flex;
            gap: 12pt;
            margin-top: 4pt;
        }
        .project-link {
            display: flex;
            align-items: center;
            gap: 4pt;
            font-size: 9pt;
            color: #666;
            text-decoration: none;
        }
    </style>
</head>
<body>
    <div class="resume">
        ${this.generateExecutiveHeader(resumeData)}
        ${this.generateExecutiveSummary(resumeData)}
        ${this.generateWorkExperience(resumeData)}
        ${this.generateEducation(resumeData)}
        ${this.generateSkills(resumeData)}
        ${this.generateProjects(resumeData)}
        ${this.generateCertifications(resumeData)}
    </div>
</body>
</html>`;
  }

  // ==================== CREATIVE TEMPLATE ====================
  generateCreativeHTML(resumeData) {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Creative Resume - ${resumeData.personalInfo.name}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.5; 
            color: #2c3e50;
            background: #ffffff;
            font-size: 10pt;
            margin: 0;
            padding: 0;
        }
        .resume {
            max-width: 210mm;
            min-height: 297mm;
            margin: 0 auto;
            background: white;
            display: flex;
        }
        
        .sidebar {
            width: 35%;
            background: #34495e;
            color: white;
            padding: 15mm 8mm;
            min-height: 297mm;
        }
        .main-content {
            width: 65%;
            padding: 15mm 12mm;
        }
        
        .name {
            font-size: 20pt;
            font-weight: 700;
            margin-bottom: 6pt;
            color: white;
            line-height: 1.2;
        }
        .professional-title {
            font-size: 12pt;
            color: #bdc3c7;
            margin-bottom: 12pt;
            font-style: italic;
        }
        
        /* Professional Summary */
        .summary-section {
            background: #ecf0f1;
            padding: 12pt;
            border-radius: 6pt;
            margin-bottom: 16pt;
            border-left: 4pt solid #3498db;
        }
        .summary-text {
            font-size: 10.5pt;
            color: #2c3e50;
            line-height: 1.5;
            text-align: justify;
        }
        
        .section-title {
            font-size: 11pt;
            font-weight: 700;
            color: #34495e;
            text-transform: uppercase;
            letter-spacing: 1pt;
            margin-bottom: 10pt;
            border-left: 3pt solid #3498db;
            padding-left: 8pt;
        }
        .sidebar-section {
            margin-bottom: 16pt;
        }
        .sidebar-title {
            font-size: 10pt;
            font-weight: 700;
            color: #ecf0f1;
            text-transform: uppercase;
            letter-spacing: 1pt;
            margin-bottom: 8pt;
            border-bottom: 1pt solid #4a6572;
            padding-bottom: 3pt;
        }
        .sidebar-content {
            font-size: 9.5pt;
            color: #bdc3c7;
            line-height: 1.5;
        }
        
        .contact-item {
            margin-bottom: 4pt;
            display: flex;
            align-items: center;
        }
        .contact-icon {
            margin-right: 6pt;
            font-size: 9pt;
            width: 12pt;
        }
        .contact-link {
            color: #bdc3c7;
            text-decoration: none;
            display: flex;
            align-items: center;
            gap: 4pt;
        }
        
        .experience-item {
            margin-bottom: 12pt;
        }
        .experience-header {
            display: flex;
            justify-content: space-between;
            margin-bottom: 4pt;
        }
        .company-name {
            font-weight: 700;
            font-size: 10.5pt;
            color: #2c3e50;
        }
        .job-title {
            font-weight: 600;
            font-size: 10pt;
            color: #34495e;
            margin-top: 1pt;
        }
        .duration {
            font-size: 9pt;
            color: #7f8c8d;
            font-weight: 500;
        }
        .bullet-points {
            padding-left: 10pt;
        }
        .bullet-point {
            font-size: 9.5pt;
            color: #555;
            margin-bottom: 3pt;
            line-height: 1.4;
            position: relative;
        }
        .bullet-point::before {
            content: "•";
            color: #3498db;
            font-weight: bold;
            position: absolute;
            left: -7pt;
        }
        
        .skill-item {
            margin-bottom: 2pt;
            font-size: 9.5pt;
        }
        
        .project-links {
            display: flex;
            gap: 12pt;
            margin-top: 4pt;
        }
        .project-link {
            display: flex;
            align-items: center;
            gap: 4pt;
            font-size: 9pt;
            color: #3498db;
            text-decoration: none;
        }
        
        /* Clear floats for proper PDF rendering */
        .clearfix::after {
            content: "";
            clear: both;
            display: table;
        }
    </style>
</head>
<body>
    <div class="resume clearfix">
        <div class="sidebar">
            ${this.generateCreativeSidebar(resumeData)}
        </div>
        <div class="main-content">
            ${this.generateCreativeMain(resumeData)}
        </div>
    </div>
</body>
</html>`;
  }

  // ==================== TECHNICAL TEMPLATE ====================
  generateTechnicalHTML(resumeData) {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Technical Resume - ${resumeData.personalInfo.name}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'SF Mono', 'Monaco', 'Consolas', monospace;
            line-height: 1.4; 
            color: #24292e;
            background: #ffffff;
            font-size: 10pt;
        }
        .resume {
            max-width: 210mm;
            min-height: 297mm;
            margin: 0 auto;
            padding: 15mm;
            background: #f6f8fa;
        }
        
        .header {
            background: #24292e;
            color: white;
            padding: 15pt;
            margin-bottom: 20pt;
            border-radius: 6pt;
        }
        .name {
            font-size: 18pt;
            font-weight: 600;
            margin-bottom: 4pt;
            color: #f9826c;
        }
        .professional-title {
            font-size: 11pt;
            color: #8b949e;
            margin-bottom: 8pt;
        }
        .contact-info {
            font-size: 9.5pt;
            color: #8b949e;
        }
        .contact-link {
            color: #8b949e;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 4pt;
        }
        
        /* Professional Summary */
        .summary-section {
            background: white;
            padding: 12pt;
            margin-bottom: 12pt;
            border-radius: 6pt;
            border: 1pt solid #e1e4e8;
            border-left: 4pt solid #f9826c;
        }
        .summary-text {
            font-size: 10.5pt;
            color: #24292e;
            line-height: 1.5;
        }
        
        .section {
            background: white;
            padding: 12pt;
            margin-bottom: 12pt;
            border-radius: 6pt;
            border: 1pt solid #e1e4e8;
        }
        .section-title {
            font-size: 11pt;
            font-weight: 600;
            color: #24292e;
            margin-bottom: 8pt;
            border-bottom: 1pt solid #e1e4e8;
            padding-bottom: 4pt;
        }
        
        .experience-item {
            margin-bottom: 10pt;
        }
        .experience-header {
            display: flex;
            justify-content: space-between;
            margin-bottom: 4pt;
        }
        .company-name {
            font-weight: 600;
            font-size: 10.5pt;
            color: #24292e;
        }
        .job-title {
            font-weight: 500;
            font-size: 10pt;
            color: #586069;
            margin-top: 1pt;
        }
        .duration {
            font-size: 9pt;
            color: #6a737d;
        }
        .bullet-points {
            padding-left: 10pt;
        }
        .bullet-point {
            font-size: 9.5pt;
            color: #444d56;
            margin-bottom: 3pt;
            line-height: 1.4;
            position: relative;
        }
        .bullet-point::before {
            content: ">";
            color: #f9826c;
            font-weight: bold;
            position: absolute;
            left: -7pt;
        }
        
        .skill-tag {
            display: inline-block;
            background: #f1f8ff;
            color: #0366d6;
            padding: 2pt 6pt;
            margin: 2pt;
            border-radius: 3pt;
            font-size: 9pt;
            border: 1pt solid #d1d5da;
        }
        
        .project-links {
            display: flex;
            gap: 12pt;
            margin-top: 4pt;
        }
        .project-link {
            display: flex;
            align-items: center;
            gap: 4pt;
            font-size: 9pt;
            color: #0366d6;
            text-decoration: none;
        }
    </style>
</head>
<body>
    <div class="resume">
        ${this.generateTechnicalHeader(resumeData)}
        ${this.generateTechnicalSummary(resumeData)}
        ${this.generateTechnicalSkills(resumeData)}
        ${this.generateWorkExperience(resumeData)}
        ${this.generateProjects(resumeData)}
        ${this.generateEducation(resumeData)}
        ${this.generateCertifications(resumeData)}
    </div>
</body>
</html>`;
  }

  // ==================== CORPORATE TEMPLATE ====================
  generateCorporateHTML(resumeData) {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Corporate Resume - ${resumeData.personalInfo.name}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'Calibri', 'Arial', sans-serif;
            line-height: 1.3; 
            color: #2f5496;
            background: #ffffff;
            font-size: 11pt;
        }
        .resume {
            max-width: 210mm;
            min-height: 297mm;
            margin: 0 auto;
            padding: 15mm;
            border: 1pt solid #2f5496;
        }
        
        .header {
            text-align: center;
            margin-bottom: 20pt;
            padding-bottom: 15pt;
            border-bottom: 3pt double #2f5496;
        }
        .name {
            font-size: 20pt;
            font-weight: 700;
            color: #2f5496;
            margin-bottom: 6pt;
        }
        .professional-title {
            font-size: 13pt;
            color: #2f5496;
            font-weight: 600;
            margin-bottom: 10pt;
        }
        .contact-info {
            font-size: 10pt;
            color: #2f5496;
        }
        .contact-link {
            color: #2f5496;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 4pt;
        }
        
        /* Professional Summary */
        .summary-section {
            background: #e6f2ff;
            padding: 12pt;
            border-radius: 4pt;
            margin-bottom: 15pt;
            border: 1pt solid #2f5496;
        }
        .summary-text {
            font-size: 11pt;
            color: #2f5496;
            line-height: 1.4;
            text-align: center;
            font-weight: 500;
        }
        
        .section {
            margin-bottom: 15pt;
        }
        .section-title {
            font-size: 12pt;
            font-weight: 700;
            color: #2f5496;
            background: #dbe5f1;
            padding: 4pt 8pt;
            margin-bottom: 8pt;
            border-left: 4pt solid #2f5496;
        }
        
        .experience-item {
            margin-bottom: 10pt;
        }
        .experience-header {
            display: flex;
            justify-content: space-between;
            margin-bottom: 4pt;
        }
        .company-name {
            font-weight: 700;
            font-size: 11pt;
            color: #2f5496;
        }
        .job-title {
            font-weight: 600;
            font-size: 10.5pt;
            color: #44546a;
            margin-top: 1pt;
        }
        .duration {
            font-size: 9.5pt;
            color: #7f8c8d;
        }
        .bullet-points {
            padding-left: 12pt;
        }
        .bullet-point {
            font-size: 10pt;
            color: #444;
            margin-bottom: 3pt;
            line-height: 1.3;
            position: relative;
        }
        .bullet-point::before {
            content: "•";
            color: #2f5496;
            font-weight: bold;
            position: absolute;
            left: -8pt;
        }
        
        .project-links {
            display: flex;
            gap: 12pt;
            margin-top: 4pt;
        }
        .project-link {
            display: flex;
            align-items: center;
            gap: 4pt;
            font-size: 9pt;
            color: #2f5496;
            text-decoration: none;
        }
    </style>
</head>
<body>
    <div class="resume">
        ${this.generateCorporateHeader(resumeData)}
        ${this.generateCorporateSummary(resumeData)}
        ${this.generateCorporateExperience(resumeData)}
        ${this.generateCorporateEducation(resumeData)}
        ${this.generateCorporateSkills(resumeData)}
        ${this.generateProjects(resumeData)}
        ${this.generateCertifications(resumeData)}
    </div>
</body>
</html>`;
  }

  // ==================== PROFESSIONAL SUMMARY GENERATORS ====================
  generateProfessionalSummary(resumeData) {
    const { personalInfo } = resumeData;
    console.log('Summary Data:', personalInfo.summary); // Debug log
    if (!personalInfo.summary || personalInfo.summary.trim() === '') return '';
    
    return `
        <div class="summary-section">
            <div class="summary-text">${this.escapeHTML(personalInfo.summary)}</div>
        </div>
    `;
  }

  generateExecutiveSummary(resumeData) {
    const { personalInfo } = resumeData;
    if (!personalInfo.summary || personalInfo.summary.trim() === '') return '';
    
    return `
        <div class="summary-section">
            <div class="summary-text">${this.escapeHTML(personalInfo.summary)}</div>
        </div>
    `;
  }

  generateTechnicalSummary(resumeData) {
    const { personalInfo } = resumeData;
    if (!personalInfo.summary || personalInfo.summary.trim() === '') return '';
    
    return `
        <div class="summary-section">
            <div class="summary-text">${this.escapeHTML(personalInfo.summary)}</div>
        </div>
    `;
  }

  generateCorporateSummary(resumeData) {
    const { personalInfo } = resumeData;
    if (!personalInfo.summary || personalInfo.summary.trim() === '') return '';
    
    return `
        <div class="summary-section">
            <div class="summary-text">${this.escapeHTML(personalInfo.summary)}</div>
        </div>
    `;
  }

  // ==================== HEADER GENERATORS WITH ALL SOCIAL LINKS ====================
  generateModernHeader(resumeData) {
    const { personalInfo, socialLinks } = resumeData;
    console.log('Modern Header Social Links:', socialLinks); // Debug log
    
    return `
        <div class="header">
            <div class="name">${this.escapeHTML(personalInfo.name || 'Your Name')}</div>
            ${personalInfo.professionalTitle ? `<div class="professional-title">${this.escapeHTML(personalInfo.professionalTitle)}</div>` : ''}
            <div class="contact-info">
                ${personalInfo.email ? `<a href="mailto:${personalInfo.email}" class="contact-link">✉ ${this.escapeHTML(personalInfo.email)}</a>` : ''}
                ${personalInfo.phone ? `<a href="tel:${personalInfo.phone}" class="contact-link">📱 ${this.escapeHTML(personalInfo.phone)}</a>` : ''}
                ${personalInfo.address ? `<span class="contact-link">📍 ${this.escapeHTML(personalInfo.address)}</span>` : ''}
                ${socialLinks?.linkedin ? `<a href="${this.ensureHttp(socialLinks.linkedin)}" class="contact-link">💼 LinkedIn</a>` : ''}
                ${socialLinks?.github ? `<a href="${this.ensureHttp(socialLinks.github)}" class="contact-link">⚡ GitHub</a>` : ''}
                ${socialLinks?.portfolio ? `<a href="${this.ensureHttp(socialLinks.portfolio)}" class="contact-link">🌐 Portfolio</a>` : ''}
                ${socialLinks?.twitter ? `<a href="${this.ensureHttp(socialLinks.twitter)}" class="contact-link">🐦 Twitter</a>` : ''}
            </div>
        </div>
    `;
  }

  generateExecutiveHeader(resumeData) {
    const { personalInfo, socialLinks } = resumeData;
    
    return `
        <div class="header">
            <div class="name">${this.escapeHTML(personalInfo.name || 'Your Name')}</div>
            ${personalInfo.professionalTitle ? `<div class="professional-title">${this.escapeHTML(personalInfo.professionalTitle)}</div>` : ''}
            <div class="contact-info">
                ${personalInfo.email ? `<a href="mailto:${personalInfo.email}" class="contact-link">✉ ${this.escapeHTML(personalInfo.email)}</a>` : ''}
                ${personalInfo.phone ? `<a href="tel:${personalInfo.phone}" class="contact-link">📱 ${this.escapeHTML(personalInfo.phone)}</a>` : ''}
                ${personalInfo.address ? `<span class="contact-link">📍 ${this.escapeHTML(personalInfo.address)}</span>` : ''}
                ${socialLinks?.linkedin ? `<a href="${this.ensureHttp(socialLinks.linkedin)}" class="contact-link">LinkedIn</a>` : ''}
                ${socialLinks?.portfolio ? `<a href="${this.ensureHttp(socialLinks.portfolio)}" class="contact-link">Portfolio</a>` : ''}
            </div>
        </div>
    `;
  }

  generateCreativeSidebar(resumeData) {
    const { personalInfo, socialLinks } = resumeData;
    
    return `
        <div class="name">${this.escapeHTML(personalInfo.name || 'Your Name')}</div>
        ${personalInfo.professionalTitle ? `<div class="professional-title">${this.escapeHTML(personalInfo.professionalTitle)}</div>` : ''}
        
        <div class="sidebar-section">
            <div class="sidebar-title">Contact</div>
            <div class="sidebar-content">
                ${personalInfo.email ? `<a href="mailto:${personalInfo.email}" class="contact-link"><span class="contact-icon">✉</span>${this.escapeHTML(personalInfo.email)}</a>` : ''}
                ${personalInfo.phone ? `<a href="tel:${personalInfo.phone}" class="contact-link"><span class="contact-icon">📱</span>${this.escapeHTML(personalInfo.phone)}</a>` : ''}
                ${personalInfo.address ? `<div class="contact-item"><span class="contact-icon">📍</span>${this.escapeHTML(personalInfo.address)}</div>` : ''}
                ${socialLinks?.linkedin ? `<a href="${this.ensureHttp(socialLinks.linkedin)}" class="contact-link"><span class="contact-icon">💼</span>LinkedIn</a>` : ''}
                ${socialLinks?.github ? `<a href="${this.ensureHttp(socialLinks.github)}" class="contact-link"><span class="contact-icon">⚡</span>GitHub</a>` : ''}
                ${socialLinks?.portfolio ? `<a href="${this.ensureHttp(socialLinks.portfolio)}" class="contact-link"><span class="contact-icon">🌐</span>Portfolio</a>` : ''}
                ${socialLinks?.twitter ? `<a href="${this.ensureHttp(socialLinks.twitter)}" class="contact-link"><span class="contact-icon">🐦</span>Twitter</a>` : ''}
            </div>
        </div>
        
        ${resumeData.skills && resumeData.skills.filter(s => s && s.trim()).length > 0 ? `
        <div class="sidebar-section">
            <div class="sidebar-title">Skills</div>
            <div class="sidebar-content">
                ${resumeData.skills.filter(s => s && s.trim()).map(skill => `<div class="skill-item">• ${this.escapeHTML(skill)}</div>`).join('')}
            </div>
        </div>
        ` : ''}
        
        ${resumeData.languages && resumeData.languages.filter(l => l && l.trim()).length > 0 ? `
        <div class="sidebar-section">
            <div class="sidebar-title">Languages</div>
            <div class="sidebar-content">
                ${resumeData.languages.filter(l => l && l.trim()).map(lang => `<div>• ${this.escapeHTML(lang)}</div>`).join('')}
            </div>
        </div>
        ` : ''}
        
        ${resumeData.certifications && resumeData.certifications.filter(c => c && c.trim()).length > 0 ? `
        <div class="sidebar-section">
            <div class="sidebar-title">Certifications</div>
            <div class="sidebar-content">
                ${resumeData.certifications.filter(c => c && c.trim()).map(cert => `<div>• ${this.escapeHTML(cert)}</div>`).join('')}
            </div>
        </div>
        ` : ''}
    `;
  }

  generateCreativeMain(resumeData) {
    return `
        ${this.generateProfessionalSummary(resumeData)}
        ${this.generateWorkExperience(resumeData)}
        ${this.generateEducation(resumeData)}
        ${this.generateProjects(resumeData)}
    `;
  }

  generateTechnicalHeader(resumeData) {
    const { personalInfo, socialLinks } = resumeData;
    
    return `
        <div class="header">
            <div class="name">${this.escapeHTML(personalInfo.name || 'Your Name')}</div>
            ${personalInfo.professionalTitle ? `<div class="professional-title">${this.escapeHTML(personalInfo.professionalTitle)}</div>` : ''}
            <div class="contact-info">
                ${personalInfo.email ? `<a href="mailto:${personalInfo.email}" class="contact-link">✉ ${this.escapeHTML(personalInfo.email)}</a>` : ''}
                ${personalInfo.phone ? `<a href="tel:${personalInfo.phone}" class="contact-link">📱 ${this.escapeHTML(personalInfo.phone)}</a>` : ''}
                ${socialLinks?.linkedin ? `<a href="${this.ensureHttp(socialLinks.linkedin)}" class="contact-link">💼 LinkedIn</a>` : ''}
                ${socialLinks?.github ? `<a href="${this.ensureHttp(socialLinks.github)}" class="contact-link">⚡ GitHub</a>` : ''}
                ${socialLinks?.portfolio ? `<a href="${this.ensureHttp(socialLinks.portfolio)}" class="contact-link">🌐 Portfolio</a>` : ''}
                ${socialLinks?.twitter ? `<a href="${this.ensureHttp(socialLinks.twitter)}" class="contact-link">🐦 Twitter</a>` : ''}
            </div>
        </div>
    `;
  }

  generateCorporateHeader(resumeData) {
    const { personalInfo, socialLinks } = resumeData;
    
    return `
        <div class="header">
            <div class="name">${this.escapeHTML(personalInfo.name || 'Your Name')}</div>
            ${personalInfo.professionalTitle ? `<div class="professional-title">${this.escapeHTML(personalInfo.professionalTitle)}</div>` : ''}
            <div class="contact-info">
                ${personalInfo.email ? `<a href="mailto:${personalInfo.email}" class="contact-link">✉ ${this.escapeHTML(personalInfo.email)}</a>` : ''}
                ${personalInfo.phone ? `<a href="tel:${personalInfo.phone}" class="contact-link">📱 ${this.escapeHTML(personalInfo.phone)}</a>` : ''}
                ${personalInfo.address ? `<span class="contact-link">📍 ${this.escapeHTML(personalInfo.address)}</span>` : ''}
                ${socialLinks?.linkedin ? `<a href="${this.ensureHttp(socialLinks.linkedin)}" class="contact-link">💼 LinkedIn</a>` : ''}
                ${socialLinks?.portfolio ? `<a href="${this.ensureHttp(socialLinks.portfolio)}" class="contact-link">🌐 Portfolio</a>` : ''}
            </div>
        </div>
    `;
  }

  // ==================== CONTENT GENERATORS ====================
  generateWorkExperience(resumeData) {
    if (!resumeData.workExperience || !Array.isArray(resumeData.workExperience)) return '';
    
    const validExperiences = resumeData.workExperience.filter(exp => 
      exp && (exp.company?.trim() || exp.role?.trim())
    );
    
    if (validExperiences.length === 0) return '';
    
    const experienceItems = validExperiences.map(exp => {
      const bulletPoints = this.formatBulletPoints(exp.description);
      const achievements = this.formatBulletPoints(exp.achievements);
      const allPoints = [...bulletPoints, ...achievements];
      
      return `
        <div class="experience-item">
            <div class="experience-header">
                <div>
                    <div class="company-name">${this.escapeHTML(exp.company || '')}</div>
                    <div class="job-title">${this.escapeHTML(exp.role || '')}</div>
                </div>
                <div class="duration">${this.escapeHTML(exp.duration || '')}</div>
            </div>
            ${allPoints.length > 0 ? `
            <div class="bullet-points">
                ${allPoints.map(point => `<div class="bullet-point">${point}</div>`).join('')}
            </div>
            ` : ''}
        </div>
      `;
    }).join('');

    return `
        <div class="section">
            <div class="section-title">Work Experience</div>
            ${experienceItems}
        </div>
    `;
  }

  generateEducation(resumeData) {
    if (!resumeData.education || !Array.isArray(resumeData.education)) return '';
    
    const validEducation = resumeData.education.filter(edu => 
      edu && (edu.institution?.trim() || edu.degree?.trim())
    );
    
    if (validEducation.length === 0) return '';
    
    const educationItems = validEducation.map(edu => {
      const highlights = [];
      if (edu.gpa) highlights.push(`GPA: ${this.escapeHTML(edu.gpa)}`);
      if (edu.honors) highlights.push(`Honors: ${this.escapeHTML(edu.honors)}`);
      
      return `
        <div class="education-item">
            <div class="education-header">
                <div>
                    <div class="school-name">${this.escapeHTML(edu.institution || '')}</div>
                    <div class="degree">${this.escapeHTML(edu.degree || '')}</div>
                </div>
                <div class="duration">${this.escapeHTML(edu.year || '')}</div>
            </div>
            ${highlights.length > 0 ? `
            <div class="bullet-points">
                ${highlights.map(highlight => `<div class="bullet-point">${highlight}</div>`).join('')}
            </div>
            ` : ''}
        </div>
      `;
    }).join('');

    return `
        <div class="section">
            <div class="section-title">Education</div>
            ${educationItems}
        </div>
    `;
  }

  generateSkills(resumeData) {
    if (!resumeData.skills || !Array.isArray(resumeData.skills)) return '';
    
    const validSkills = resumeData.skills.filter(skill => skill && skill.trim());
    if (validSkills.length === 0) return '';
    
    return `
        <div class="section">
            <div class="section-title">Skills</div>
            <div class="skills-list">
                ${validSkills.map(skill => `<span class="skill-item">${this.escapeHTML(skill)}</span>`).join('')}
            </div>
        </div>
    `;
  }

  generateTechnicalSkills(resumeData) {
    if (!resumeData.skills || !Array.isArray(resumeData.skills)) return '';
    
    const validSkills = resumeData.skills.filter(skill => skill && skill.trim());
    if (validSkills.length === 0) return '';
    
    return `
        <div class="section">
            <div class="section-title">Technical Skills</div>
            <div>${validSkills.map(skill => `<span class="skill-tag">${this.escapeHTML(skill)}</span>`).join('')}</div>
        </div>
    `;
  }

  generateProjects(resumeData) {
    if (!resumeData.projects || !Array.isArray(resumeData.projects)) return '';
    
    const validProjects = resumeData.projects.filter(project => 
      project && project.projectName?.trim()
    );
    
    if (validProjects.length === 0) return '';
    
    const projectItems = validProjects.map(project => {
      const bulletPoints = this.formatBulletPoints(project.description);
      
      return `
        <div class="experience-item">
            <div class="experience-header">
                <div>
                    <div class="company-name">${this.escapeHTML(project.projectName || '')}</div>
                    ${project.technologies ? `<div class="job-title">${this.escapeHTML(project.technologies)}</div>` : ''}
                </div>
            </div>
            ${bulletPoints.length > 0 ? `
            <div class="bullet-points">
                ${bulletPoints.map(point => `<div class="bullet-point">${point}</div>`).join('')}
            </div>
            ` : ''}
            ${(project.liveUrl || project.githubLink) ? `
            <div class="project-links">
                ${project.liveUrl ? `<a href="${this.ensureHttp(project.liveUrl)}" class="project-link">🌐 Live Demo</a>` : ''}
                ${project.githubLink ? `<a href="${this.ensureHttp(project.githubLink)}" class="project-link">💻 Source Code</a>` : ''}
            </div>
            ` : ''}
        </div>
      `;
    }).join('');

    return `
        <div class="section">
            <div class="section-title">Projects</div>
            ${projectItems}
        </div>
    `;
  }

  generateCertifications(resumeData) {
    if (!resumeData.certifications || !Array.isArray(resumeData.certifications)) return '';
    
    const validCerts = resumeData.certifications.filter(cert => cert && cert.trim());
    if (validCerts.length === 0) return '';
    
    return `
        <div class="section">
            <div class="section-title">Certifications</div>
            <div class="bullet-points">
                ${validCerts.map(cert => `<div class="bullet-point">${this.escapeHTML(cert)}</div>`).join('')}
            </div>
        </div>
    `;
  }

  generateLanguages(resumeData) {
    if (!resumeData.languages || !Array.isArray(resumeData.languages)) return '';
    
    const validLanguages = resumeData.languages.filter(lang => lang && lang.trim());
    if (validLanguages.length === 0) return '';
    
    return `
        <div class="section">
            <div class="section-title">Languages</div>
            <div class="skills-list">
                ${validLanguages.map(lang => `<span class="skill-item">${this.escapeHTML(lang)}</span>`).join('')}
            </div>
        </div>
    `;
  }

  generateCorporateExperience(resumeData) {
    if (!resumeData.workExperience || !Array.isArray(resumeData.workExperience)) return '';
    
    const validExperiences = resumeData.workExperience.filter(exp => 
      exp && (exp.company?.trim() || exp.role?.trim())
    );
    
    if (validExperiences.length === 0) return '';
    
    const experienceItems = validExperiences.map(exp => {
      const bulletPoints = this.formatBulletPoints(exp.description);
      const achievements = this.formatBulletPoints(exp.achievements);
      const allPoints = [...bulletPoints, ...achievements];
      
      return `
        <div class="experience-item">
            <div class="experience-header">
                <div>
                    <div class="company-name">${this.escapeHTML(exp.company || '')}</div>
                    <div class="job-title">${this.escapeHTML(exp.role || '')}</div>
                </div>
                <div class="duration">${this.escapeHTML(exp.duration || '')}</div>
            </div>
            ${allPoints.length > 0 ? `
            <div class="bullet-points">
                ${allPoints.map(point => `<div class="bullet-point">${point}</div>`).join('')}
            </div>
            ` : ''}
        </div>
      `;
    }).join('');

    return `
        <div class="section">
            <div class="section-title">Professional Experience</div>
            ${experienceItems}
        </div>
    `;
  }

  generateCorporateEducation(resumeData) {
    if (!resumeData.education || !Array.isArray(resumeData.education)) return '';
    
    const validEducation = resumeData.education.filter(edu => 
      edu && (edu.institution?.trim() || edu.degree?.trim())
    );
    
    if (validEducation.length === 0) return '';
    
    const educationItems = validEducation.map(edu => {
      const highlights = [];
      if (edu.gpa) highlights.push(`GPA: ${this.escapeHTML(edu.gpa)}`);
      if (edu.honors) highlights.push(`Honors: ${this.escapeHTML(edu.honors)}`);
      
      return `
        <div class="education-item">
            <div class="education-header">
                <div>
                    <div class="school-name">${this.escapeHTML(edu.institution || '')}</div>
                    <div class="degree">${this.escapeHTML(edu.degree || '')}</div>
                </div>
                <div class="duration">${this.escapeHTML(edu.year || '')}</div>
            </div>
            ${highlights.length > 0 ? `
            <div class="bullet-points">
                ${highlights.map(highlight => `<div class="bullet-point">${highlight}</div>`).join('')}
            </div>
            ` : ''}
        </div>
      `;
    }).join('');

    return `
        <div class="section">
            <div class="section-title">Education</div>
            ${educationItems}
        </div>
    `;
  }

  generateCorporateSkills(resumeData) {
    if (!resumeData.skills || !Array.isArray(resumeData.skills)) return '';
    
    const validSkills = resumeData.skills.filter(skill => skill && skill.trim());
    if (validSkills.length === 0) return '';
    
    return `
        <div class="section">
            <div class="section-title">Core Competencies</div>
            <div>${validSkills.map(skill => `• ${this.escapeHTML(skill)}`).join(' ')}</div>
        </div>
    `;
  }

  // ==================== HELPER METHODS ====================
  formatBulletPoints(text) {
    if (!text || text.trim() === '') return [];
    
    const points = text.split(/[.!?]+/).filter(s => s.trim().length > 5);
    
    return points.map(point => {
      let formatted = point.trim();
      formatted = formatted.charAt(0).toUpperCase() + formatted.slice(1);
      if (!formatted.endsWith('.')) formatted += '.';
      return this.escapeHTML(formatted);
    }).slice(0, 6);
  }

  escapeHTML(text) {
    if (!text) return '';
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
  }

  ensureHttp(url) {
    if (!url) return '#';
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return url;
    }
    return `https://${url}`;
  }
}

module.exports = new PDFService();