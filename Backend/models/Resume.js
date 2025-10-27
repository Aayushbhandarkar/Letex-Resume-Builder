const mongoose = require('mongoose');

// In-memory storage fallback
const memoryStorage = new Map();

// Resume Schema supporting partial/optional data
const resumeSchema = new mongoose.Schema({
  personalInfo: {
    name: { type: String, required: true },
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
    address: { type: String, default: '' },
    professionalTitle: { type: String, default: '' }
  },
  socialLinks: {
    github: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    portfolio: { type: String, default: '' },
    twitter: { type: String, default: '' }
  },
  workExperience: [{
    company: { type: String, default: '' },
    role: { type: String, default: '' },
    duration: { type: String, default: '' },
    description: { type: String, default: '' },
    achievements: { type: String, default: '' }
  }],
  education: [{
    institution: { type: String, default: '' },
    degree: { type: String, default: '' },
    year: { type: String, default: '' },
    gpa: { type: String, default: '' },
    honors: { type: String, default: '' }
  }],
  projects: [{
    projectName: { type: String, default: '' },
    liveUrl: { type: String, default: '' },
    githubLink: { type: String, default: '' },
    technologies: { type: String, default: '' },
    description: { type: String, default: '' }
  }],
  skills: [{ type: String }],
  certifications: [{ type: String }],
  languages: [{ type: String }],
  template: { type: String, default: 'modern' },
  createdAt: { type: Date, default: Date.now }
}, {
  strict: false
});

// Check if MongoDB is connected
const isMongoConnected = () => {
  return mongoose.connection.readyState === 1;
};

// Enhanced Resume model with fallback
const Resume = mongoose.model('Resume', resumeSchema);

// Enhanced methods with fallback
Resume.createWithFallback = async function(resumeData) {
  if (isMongoConnected()) {
    return await this.create(resumeData);
  } else {
    // Use in-memory storage
    const id = Date.now().toString();
    const resume = {
      _id: id,
      ...resumeData,
      createdAt: new Date()
    };
    memoryStorage.set(id, resume);
    return resume;
  }
};

Resume.findByIdWithFallback = async function(id) {
  if (isMongoConnected()) {
    return await this.findById(id);
  } else {
    return memoryStorage.get(id) || null;
  }
};

module.exports = Resume;