const express = require('express');
const router = express.Router();
const resumeController = require('../controllers/resumeController');

// Create new resume
router.post('/resumes', resumeController.createResume);

// Generate PDF
router.post('/resumes/:resumeId/generate-pdf', resumeController.generatePDF);

// Get resume data
router.get('/resumes/:resumeId', resumeController.getResume);

module.exports = router;