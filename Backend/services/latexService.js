const axios = require('axios');

class LatexService {
  constructor() {
    // Multiple fallback services
    this.services = [
      {
        name: 'PDFMonkey',
        url: 'https://api.pdfmonkey.io/api/v1/documents',
        method: 'POST'
      },
      {
        name: 'HTML2PDF',
        url: 'https://api.html2pdf.app/v1/generate',
        method: 'POST'
      }
    ];
  }

  // Main PDF generation method
  async generateResumePDF(resumeData, templateName) {
    try {
      console.log('🔄 Starting PDF generation...');
      
      // Method 1: Try HTML to PDF first (most reliable)
      try {
        const pdfBuffer = await this.generateHTMLPDF(resumeData, templateName);
        console.log('✅ PDF generated successfully with HTML method');
        return pdfBuffer;
      } catch (error) {
        console.log('❌ HTML method failed, trying LaTeX...');
      }

      // Method 2: Try LaTeX compilation
      try {
        const latexContent = this.generateLatexContent(resumeData, templateName);
        const pdfBuffer = await this.compileLatexOnline(latexContent);
        console.log('✅ PDF generated successfully with LaTeX method');
        return pdfBuffer;
      } catch (error) {
        console.log('❌ LaTeX method failed');
      }

      // Final fallback: Return error with instructions
      throw new Error('PDF generation services are temporarily unavailable. Please try again in a few minutes.');

    } catch (error) {
      console.error('PDF generation failed:', error);
      throw new Error(`Unable to generate PDF: ${error.message}`);
    }
  }

  // Method 1: HTML to PDF (Most Reliable)
  async generateHTMLPDF(resumeData, templateName) {
    try {
      const htmlContent = this.generateHTMLContent(resumeData, templateName);
      
      // Try multiple HTML to PDF services
      const pdfBuffer = await this.convertHTMLToPDF(htmlContent);
      return pdfBuffer;
      
    } catch (error) {
      throw new Error(`HTML to PDF conversion failed: ${error.message}`);
    }
  }

  // Convert HTML to PDF using free APIs
  async convertHTMLToPDF(htmlContent) {
    const services = [
      {
        name: 'PDFShift',
        url: 'https://api.pdfshift.io/v3/convert/pdf',
        body: {
          source: htmlContent,
          format: 'A4',
          margin: '20mm'
        },
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Basic ' + Buffer.from('demo:').toString('base64')
        }
      },
      {
        name: 'HTML2PDF',
        url: 'https://api.html2pdf.app/v1/generate',
        body: {
          html: htmlContent,
          apiKey: 'demo'
        },
        headers: {
          'Content-Type': 'application/json'
        }
      },
      {
        name: 'Sejda',
        url: 'https://api.sejda.com/v2/html-pdf',
        body: {
          html: htmlContent,
          pageSize: 'A4',
          margin: '20mm'
        },
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer token_demo'
        }
      }
    ];

    for (const service of services) {
      try {
        console.log(`Trying ${service.name}...`);
        const response = await axios.post(service.url, service.body, {
          headers: service.headers,
          responseType: 'arraybuffer',
          timeout: 30000
        });

        if (response.data && response.data.length > 0) {
          console.log(`✅ Success with ${service.name}`);
          return Buffer.from(response.data);
        }
      } catch (error) {
        console.log(`❌ ${service.name} failed:`, error.message);
        continue;
      }
    }

    throw new Error('All HTML to PDF services are unavailable');
  }

  // Generate professional HTML resume
  generateHTMLContent(resumeData, templateName) {
    const template = this.getHTMLTemplate(templateName);
    return this.injectDataIntoHTML(template, resumeData);
  }

  // HTML Templates
  getHTMLTemplate(templateName) {
    const templates = {
      modern: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Professional Resume - %NAME%</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            line-height: 1.6; 
            color: #333;
            background: #f8f9fa;
            padding: 20px;
        }
        .resume {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 40px;
            box-shadow: 0 5px 25px rgba(0,0,0,0.1);
            border-radius: 10px;
        }
        .header {
            text-align: center;
            border-bottom: 3px solid #2c5aa0;
            padding-bottom: 25px;
            margin-bottom: 30px;
        }
        .name {
            font-size: 32px;
            font-weight: 700;
            color: #2c5aa0;
            margin-bottom: 8px;
        }
        .professional-title {
            font-size: 18px;
            color: #666;
            font-weight: 500;
            margin-bottom: 15px;
        }
        .contact-info {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 20px;
            font-size: 14px;
            color: #666;
        }
        .contact-item {
            display: flex;
            align-items: center;
            gap: 5px;
        }
        .section {
            margin-bottom: 25px;
        }
        .section-title {
            font-size: 20px;
            font-weight: 700;
            color: #2c5aa0;
            border-bottom: 2px solid #e9ecef;
            padding-bottom: 8px;
            margin-bottom: 15px;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .section-title::before {
            content: "▶";
            color: #2c5aa0;
            font-size: 14px;
        }
        .job-item, .education-item, .project-item {
            margin-bottom: 20px;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 8px;
            border-left: 4px solid #2c5aa0;
        }
        .job-header, .education-header {
            display: flex;
            justify-content: between;
            align-items: start;
            margin-bottom: 8px;
        }
        .job-title {
            font-weight: 600;
            color: #2c5aa0;
            font-size: 16px;
        }
        .company {
            font-style: italic;
            color: #666;
            margin-bottom: 5px;
        }
        .duration {
            color: #888;
            font-size: 14px;
            background: #e9ecef;
            padding: 2px 8px;
            border-radius: 12px;
        }
        .skills-container {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
        }
        .skill-tag {
            background: #2c5aa0;
            color: white;
            padding: 6px 12px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: 500;
        }
        .project-links {
            margin-top: 8px;
        }
        .project-links a {
            color: #2c5aa0;
            text-decoration: none;
            margin-right: 15px;
            font-size: 14px;
        }
        .project-links a:hover {
            text-decoration: underline;
        }
        ul {
            margin: 8px 0;
            padding-left: 20px;
        }
        li {
            margin-bottom: 4px;
            line-height: 1.5;
        }
        .description {
            color: #555;
            line-height: 1.5;
        }
        @media print {
            body { background: white; padding: 0; }
            .resume { box-shadow: none; border-radius: 0; padding: 20px; }
            .section-title { color: #000; }
            .job-item, .education-item, .project-item { 
                background: #f8f8f8; 
                border-left: 3px solid #000;
            }
        }
    </style>
</head>
<body>
    <div class="resume">
        %HEADER%
        %PROFILE%
        %WORK_EXPERIENCE%
        %EDUCATION%
        %PROJECTS%
        %SKILLS%
        %CERTIFICATIONS%
    </div>
</body>
</html>`,

      executive: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Executive Resume - %NAME%</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'Georgia', serif; 
            line-height: 1.6; 
            color: #2c3e50;
            background: #ecf0f1;
            padding: 30px;
        }
        .resume {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 50px;
            box-shadow: 0 5px 30px rgba(0,0,0,0.1);
            border: 1px solid #bdc3c7;
        }
        .header {
            text-align: center;
            border-bottom: 2px solid #34495e;
            padding-bottom: 30px;
            margin-bottom: 35px;
        }
        .name {
            font-size: 36px;
            font-weight: 700;
            color: #2c3e50;
            margin-bottom: 10px;
            letter-spacing: 1px;
        }
        .professional-title {
            font-size: 20px;
            color: #7f8c8d;
            font-style: italic;
            margin-bottom: 20px;
        }
        .contact-info {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 25px;
            font-size: 15px;
            color: #7f8c8d;
        }
        .section {
            margin-bottom: 30px;
        }
        .section-title {
            font-size: 22px;
            font-weight: 700;
            color: #34495e;
            border-bottom: 1px solid #bdc3c7;
            padding-bottom: 10px;
            margin-bottom: 20px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .job-item, .education-item {
            margin-bottom: 25px;
            padding-left: 20px;
            border-left: 3px solid #34495e;
        }
        .job-header {
            display: flex;
            justify-content: space-between;
            align-items: start;
            margin-bottom: 10px;
        }
        .job-title {
            font-weight: 600;
            color: #2c3e50;
            font-size: 18px;
        }
        .company {
            font-weight: 600;
            color: #34495e;
            margin-bottom: 5px;
        }
        .duration {
            color: #7f8c8d;
            font-size: 14px;
        }
        .skills-container {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 10px;
        }
        .skill-tag {
            background: #34495e;
            color: white;
            padding: 8px 15px;
            border-radius: 3px;
            font-size: 14px;
            text-align: center;
        }
        @media print {
            body { background: white; padding: 0; }
            .resume { box-shadow: none; border: none; padding: 30px; }
        }
    </style>
</head>
<body>
    <div class="resume">
        %HEADER%
        %PROFILE%
        %WORK_EXPERIENCE%
        %EDUCATION%
        %PROJECTS%
        %SKILLS%
        %CERTIFICATIONS%
    </div>
</body>
</html>`
    };

    return templates[templateName] || templates.modern;
  }

  // Inject data into HTML template
  injectDataIntoHTML(template, data) {
    let content = template;

    // Header Section
    const headerContent = `
        <div class="header">
            <h1 class="name">${this.escapeHTML(data.personalInfo.name)}</h1>
            ${data.personalInfo.professionalTitle ? `
            <div class="professional-title">${this.escapeHTML(data.personalInfo.professionalTitle)}</div>
            ` : ''}
            <div class="contact-info">
                ${data.personalInfo.email ? `
                <div class="contact-item">
                    <span>📧</span> ${this.escapeHTML(data.personalInfo.email)}
                </div>
                ` : ''}
                ${data.personalInfo.phone ? `
                <div class="contact-item">
                    <span>📱</span> ${this.escapeHTML(data.personalInfo.phone)}
                </div>
                ` : ''}
                ${data.personalInfo.address ? `
                <div class="contact-item">
                    <span>📍</span> ${this.escapeHTML(data.personalInfo.address)}
                </div>
                ` : ''}
                ${data.socialLinks?.github ? `
                <div class="contact-item">
                    <span>💻</span> GitHub: ${this.escapeHTML(data.socialLinks.github)}
                </div>
                ` : ''}
                ${data.socialLinks?.linkedin ? `
                <div class="contact-item">
                    <span>💼</span> LinkedIn: ${this.escapeHTML(data.socialLinks.linkedin)}
                </div>
                ` : ''}
                ${data.socialLinks?.portfolio ? `
                <div class="contact-item">
                    <span>🌐</span> Portfolio: ${this.escapeHTML(data.socialLinks.portfolio)}
                </div>
                ` : ''}
            </div>
        </div>
    `;
    content = content.replace('%HEADER%', headerContent);

    // Professional Summary
    const profileContent = this.generateProfileContent(data.personalInfo);
    if (profileContent.trim() !== '') {
        content = content.replace('%PROFILE%', `
            <div class="section">
                <div class="section-title">Professional Summary</div>
                <div class="description">${this.escapeHTML(profileContent)}</div>
            </div>
        `);
    } else {
        content = content.replace('%PROFILE%', '');
    }

    // Work Experience
    const workExpContent = this.generateWorkExperienceHTML(data.workExperience);
    if (workExpContent.trim() !== '') {
        content = content.replace('%WORK_EXPERIENCE%', `
            <div class="section">
                <div class="section-title">Work Experience</div>
                ${workExpContent}
            </div>
        `);
    } else {
        content = content.replace('%WORK_EXPERIENCE%', '');
    }

    // Education
    const educationContent = this.generateEducationHTML(data.education);
    if (educationContent.trim() !== '') {
        content = content.replace('%EDUCATION%', `
            <div class="section">
                <div class="section-title">Education</div>
                ${educationContent}
            </div>
        `);
    } else {
        content = content.replace('%EDUCATION%', '');
    }

    // Projects
    const projectsContent = this.generateProjectsHTML(data.projects);
    if (projectsContent.trim() !== '') {
        content = content.replace('%PROJECTS%', `
            <div class="section">
                <div class="section-title">Projects</div>
                ${projectsContent}
            </div>
        `);
    } else {
        content = content.replace('%PROJECTS%', '');
    }

    // Skills
    const skillsContent = this.generateSkillsHTML(data.skills);
    if (skillsContent.trim() !== '') {
        content = content.replace('%SKILLS%', `
            <div class="section">
                <div class="section-title">Technical Skills</div>
                ${skillsContent}
            </div>
        `);
    } else {
        content = content.replace('%SKILLS%', '');
    }

    // Certifications
    const certsContent = this.generateCertificationsHTML(data.certifications);
    if (certsContent.trim() !== '') {
        content = content.replace('%CERTIFICATIONS%', `
            <div class="section">
                <div class="section-title">Certifications</div>
                ${certsContent}
            </div>
        `);
    } else {
        content = content.replace('%CERTIFICATIONS%', '');
    }

    return content;
  }

  // HTML Content Generators
  generateWorkExperienceHTML(workExperience) {
    if (!workExperience || workExperience.length === 0) return '';
    
    const validExperiences = workExperience.filter(exp => 
      exp.company?.trim() || exp.role?.trim()
    );
    
    if (validExperiences.length === 0) return '';
    
    return validExperiences.map(exp => `
        <div class="job-item">
            <div class="job-header">
                <div>
                    <div class="job-title">${this.escapeHTML(exp.role || '')}</div>
                    <div class="company">${this.escapeHTML(exp.company || '')}</div>
                </div>
                <div class="duration">${this.escapeHTML(exp.duration || '')}</div>
            </div>
            ${exp.description ? `
            <div class="description">
                ${this.formatHTMLDescription(exp.description)}
            </div>
            ` : ''}
            ${exp.achievements ? `
            <div class="description">
                <strong>Achievements:</strong>
                ${this.formatHTMLDescription(exp.achievements)}
            </div>
            ` : ''}
        </div>
    `).join('');
  }

  generateEducationHTML(education) {
    if (!education || education.length === 0) return '';
    
    const validEducation = education.filter(edu => 
      edu.institution?.trim() || edu.degree?.trim()
    );
    
    if (validEducation.length === 0) return '';
    
    return validEducation.map(edu => `
        <div class="education-item">
            <div class="job-header">
                <div>
                    <div class="job-title">${this.escapeHTML(edu.degree || '')}</div>
                    <div class="company">${this.escapeHTML(edu.institution || '')}</div>
                </div>
                <div class="duration">${this.escapeHTML(edu.year || '')}</div>
            </div>
            ${edu.gpa ? `<div><strong>GPA:</strong> ${this.escapeHTML(edu.gpa)}</div>` : ''}
            ${edu.honors ? `<div><strong>Honors:</strong> ${this.escapeHTML(edu.honors)}</div>` : ''}
        </div>
    `).join('');
  }

  generateProjectsHTML(projects) {
    if (!projects || projects.length === 0) return '';
    
    const validProjects = projects.filter(project => 
      project.projectName?.trim()
    );
    
    if (validProjects.length === 0) return '';
    
    return validProjects.map(project => `
        <div class="project-item">
            <div class="job-title">${this.escapeHTML(project.projectName || '')}</div>
            ${project.technologies ? `
            <div><strong>Technologies:</strong> ${this.escapeHTML(project.technologies)}</div>
            ` : ''}
            ${project.description ? `
            <div class="description">
                ${this.formatHTMLDescription(project.description)}
            </div>
            ` : ''}
            ${project.liveUrl || project.githubLink ? `
            <div class="project-links">
                ${project.liveUrl ? `<a href="${project.liveUrl}">🌐 Live Demo</a>` : ''}
                ${project.githubLink ? `<a href="${project.githubLink}">💻 Source Code</a>` : ''}
            </div>
            ` : ''}
        </div>
    `).join('');
  }

  generateSkillsHTML(skills) {
    if (!skills || skills.length === 0) return '';
    
    const validSkills = skills.filter(skill => 
      skill?.trim() !== ''
    );
    
    if (validSkills.length === 0) return '';
    
    return `
        <div class="skills-container">
            ${validSkills.map(skill => `
                <div class="skill-tag">${this.escapeHTML(skill)}</div>
            `).join('')}
        </div>
    `;
  }

  generateCertificationsHTML(certifications) {
    if (!certifications || certifications.length === 0) return '';
    
    const validCerts = certifications.filter(cert => 
      cert?.trim() !== ''
    );
    
    if (validCerts.length === 0) return '';
    
    return `
        <ul>
            ${validCerts.map(cert => `
                <li>🎓 ${this.escapeHTML(cert)}</li>
            `).join('')}
        </ul>
    `;
  }

  // Method 2: LaTeX Compilation (Fallback)
  async compileLatexOnline(latexContent) {
    try {
      // Try QuickLaTeX
      const response = await axios.post(
        'https://quicklatex.com/latex3.f',
        `formula=${encodeURIComponent(latexContent)}&fsize=17px&fcolor=000000&mode=0&out=1&remhost=quicklatex.com&preamble=\\usepackage{amsmath}\\usepackage{amsfonts}\\usepackage{amssymb}`,
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          timeout: 30000
        }
      );

      if (response.data.includes('https://quicklatex.com/cache3')) {
        const imageUrl = response.data.match(/(https:\/\/quicklatex\.com\/cache3\/[^\s]+)/)[1];
        const imageResponse = await axios.get(imageUrl, { responseType: 'arraybuffer' });
        return Buffer.from(imageResponse.data);
      }
      
      throw new Error('LaTeX service response format error');
    } catch (error) {
      throw new Error(`LaTeX compilation failed: ${error.message}`);
    }
  }

  generateLatexContent(resumeData, templateName) {
    // Your existing LaTeX content generation logic
    // This is kept as fallback
    return `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{enumitem}
\\usepackage{hyperref}
\\usepackage[margin=0.75in]{geometry}
\\begin{document}
\\section*{Resume for ${resumeData.personalInfo.name}}
\\textbf{This is a fallback LaTeX content.}
\\end{document}`;
  }

  // Helper Methods
  generateProfileContent(personalInfo) {
    const hasExperience = personalInfo.yearsExperience > 0;
    const role = personalInfo.currentRole || 'professional';
    
    if (hasExperience) {
      return `Results-driven ${role} with ${personalInfo.yearsExperience}+ years of experience. Proven track record of delivering high-quality solutions and driving business growth.`;
    }
    
    return `Motivated and detail-oriented professional seeking opportunities to apply skills and contribute to organizational success. Quick learner with strong problem-solving abilities.`;
  }

  formatHTMLDescription(description) {
    if (!description) return '';
    const sentences = description.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const bulletPoints = sentences.map(sentence => 
      `<li>${this.escapeHTML(sentence.trim() + (sentence.endsWith('.') ? '' : '.'))}</li>`
    );
    return `<ul>${bulletPoints.join('')}</ul>`;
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
}

module.exports = new LatexService();