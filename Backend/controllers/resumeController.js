const Resume = require('../models/Resume');
const pdfService = require('../services/pdfService');

// Create new resume with partial data
exports.createResume = async (req, res) => {
  try {
    const resumeData = req.body;
    
    // Validate required name field
    if (!resumeData.personalInfo || !resumeData.personalInfo.name) {
      return res.status(400).json({ 
        error: 'Name field is required' 
      });
    }

    // Clean empty arrays and objects
    const cleanedData = cleanResumeData(resumeData);
    
    // Use enhanced create method with fallback
    const resume = await Resume.createWithFallback(cleanedData);
    
    res.status(201).json({
      success: true,
      resumeId: resume._id,
      message: 'Resume created successfully'
    });
  } catch (error) {
    console.error('Create resume error:', error);
    res.status(500).json({ 
      error: 'Failed to create resume. Please try again.' 
    });
  }
};

// Generate PDF from resume data
exports.generatePDF = async (req, res) => {
  try {
    const { resumeId } = req.params;
    const { template = 'modern' } = req.body;
    
    // Use enhanced find method with fallback
    const resume = await Resume.findByIdWithFallback(resumeId);
    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }

    console.log('🔄 Generating PDF for:', resume.personalInfo.name);
    
    // Generate PDF using Puppeteer
    const pdfBuffer = await pdfService.generateResumePDF(resume, template);
    
    const fileName = `resume_${resume.personalInfo.name.replace(/\s+/g, '_')}.pdf`;
    
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${fileName}"`,
      'Content-Length': pdfBuffer.length
    });
    
    console.log('✅ PDF generated successfully!');
    res.send(pdfBuffer);
  } catch (error) {
    console.error('PDF generation error:', error);
    res.status(500).json({ 
      error: 'PDF generation failed: ' + error.message 
    });
  }
};

// Get resume data
exports.getResume = async (req, res) => {
  try {
    const { resumeId } = req.params;
    const resume = await Resume.findByIdWithFallback(resumeId);
    
    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }
    
    res.json(resume);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to fetch resume: ' + error.message 
    });
  }
};

// Helper function to clean empty data
function cleanResumeData(data) {
  const cleaned = { ...data };
  
  // Clean empty arrays
  if (cleaned.workExperience && cleaned.workExperience.length === 0) {
    delete cleaned.workExperience;
  }
  if (cleaned.education && cleaned.education.length === 0) {
    delete cleaned.education;
  }
  if (cleaned.projects && cleaned.projects.length === 0) {
    delete cleaned.projects;
  }
  if (cleaned.skills && cleaned.skills.length === 0) {
    delete cleaned.skills;
  }
  if (cleaned.certifications && cleaned.certifications.length === 0) {
    delete cleaned.certifications;
  }
  if (cleaned.languages && cleaned.languages.length === 0) {
    delete cleaned.languages;
  }
  
  // Clean empty social links
  if (cleaned.socialLinks) {
    const hasSocialLinks = Object.values(cleaned.socialLinks).some(val => val && val.toString().trim() !== '');
    if (!hasSocialLinks) {
      delete cleaned.socialLinks;
    }
  }
  
  return cleaned;
}