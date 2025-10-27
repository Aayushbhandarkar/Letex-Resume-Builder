const axios = require('axios');

class SimpleLatexService {
  constructor() {
    this.services = [
      'https://latexonline.cc/compile',
      'https://pdfrafter.vercel.app/api/latex',
      'https://latex.ytotech.com/builds/sync'
    ];
  }

  async generateResumePDF(resumeData, templateName) {
    const latexContent = this.generateLatexContent(resumeData, templateName);
    
    // Try each service until one works
    for (const service of this.services) {
      try {
        const pdfBuffer = await this.tryCompileService(service, latexContent);
        return pdfBuffer;
      } catch (error) {
        console.log(`Service ${service} failed, trying next...`);
        continue;
      }
    }
    
    throw new Error('All LaTeX compilation services are unavailable');
  }

  async tryCompileService(serviceUrl, latexContent) {
    const response = await axios.post(serviceUrl, {
      tex: latexContent,
      compiler: 'pdflatex'
    }, {
      responseType: 'arraybuffer',
      timeout: 15000
    });
    
    return Buffer.from(response.data);
  }

  generateLatexContent(resumeData, templateName) {
    // Same content generation as above
    // ... (use the same template generation logic)
  }
}

module.exports = new SimpleLatexService();