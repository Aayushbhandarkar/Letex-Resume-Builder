import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

// Import sections
import PersonalInfo from './sections/PersonalInfo';
import SocialLinks from './sections/SocialLinks';
import WorkExperience from './sections/WorkExperience';
import Education from './sections/Education';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Certifications from './sections/Certifications';
import Languages from './sections/Languages';
import NavigationSidebar from './navigation/NavigationSidebar';
import TemplateSelection from './templates/TemplateSelection';

const Dashboard = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [resumeId, setResumeId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeSection, setActiveSection] = useState('personal');
  
  // Form state - SAME FUNCTIONALITY
  // Dashboard.jsx me initial formData me summary field add karo
const [formData, setFormData] = useState({
  personalInfo: {
    name: '',
    email: '',
    phone: '',
    address: '',
    professionalTitle: '',
    summary: '' // Yeh line add karo
  },
  socialLinks: {
    github: '',
    linkedin: '',
    portfolio: '',
    twitter: ''
  },
  workExperience: [{ 
    company: '', 
    role: '', 
    duration: '', 
    description: '',
    achievements: ''
  }],
  education: [{ 
    institution: '', 
    degree: '', 
    year: '',
    gpa: '',
    honors: ''
  }],
  projects: [{ 
    projectName: '', 
    liveUrl: '', 
    githubLink: '',
    technologies: '',
    description: ''
  }],
  skills: [''],
  certifications: [''],
  languages: ['']
});

  // Input handler - SAME FUNCTIONALITY
  const handleInputChange = (section, field, value, index = null) => {
    setFormData(prev => {
      if (index !== null) {
        const newArray = [...prev[section]];
        if (typeof newArray[index] === 'object') {
          newArray[index] = { ...newArray[index], [field]: value };
        } else {
          newArray[index] = value;
        }
        return { ...prev, [section]: newArray };
      } else if (section in prev && typeof prev[section] === 'object' && !Array.isArray(prev[section])) {
        return {
          ...prev,
          [section]: { ...prev[section], [field]: value }
        };
      }
      return prev;
    });
  };

  // Array item management - SAME FUNCTIONALITY
  const addArrayItem = (field, template = {}) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], template]
    }));
  };

  const removeArrayItem = (field, index) => {
    if (formData[field].length > 1) {
      setFormData(prev => ({
        ...prev,
        [field]: prev[field].filter((_, i) => i !== index)
      }));
    }
  };

  // Save resume - SAME FUNCTIONALITY
  const saveResume = async () => {
    try {
      if (!formData.personalInfo.name.trim()) {
        alert('Name is required to create a professional resume');
        return;
      }

      setIsLoading(true);
      const response = await axios.post('http://localhost:5000/api/resumes', formData);
      setResumeId(response.data.resumeId);
      setCurrentStep(2);
    } catch (error) {
      console.error('Error saving resume:', error);
      alert('Failed to save resume. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Generate PDF - SAME FUNCTIONALITY
  const generatePDF = async (template) => {
    try {
      setIsLoading(true);
      const response = await axios.post(
        `http://localhost:5000/api/resumes/${resumeId}/generate-pdf`,
        { template },
        { responseType: 'blob' }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Professional_Resume_${formData.personalInfo.name.replace(/\s+/g, '_')}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      alert('🎉 Your professional resume has been generated successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('❌ Failed to generate PDF. Please try again or check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  // Quick Stats - SAME FUNCTIONALITY
  const getCompletionStats = () => {
    return {
      basicInfo: !!formData.personalInfo.name.trim(),
      experience: formData.workExperience.some(exp => exp.company || exp.role),
      education: formData.education.some(edu => edu.institution || edu.degree),
      skills: formData.skills.some(skill => skill.trim())
    };
  };

  const stats = getCompletionStats();

  // Scroll to active section
  useEffect(() => {
    const element = document.getElementById(activeSection);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [activeSection]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {currentStep === 1 ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {/* Enhanced Header */}
          <div className="text-center mb-12 relative">
            {/* Background Elements */}
            <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"></div>
            
            <h1 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-100 via-gray-300 to-gray-400 bg-clip-text text-transparent relative z-10">
              Build Your Professional Resume
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
              Create a stunning, professional resume that stands out. Only{' '}
              <span className="text-gray-200 font-semibold bg-gray-700 px-2 py-1 rounded">Name</span>{' '}
              is required - fill in as much or as little as you want!
            </p>
            
            {/* Enhanced Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {[
                { key: 'basicInfo', label: 'Basic Info', icon: '👤', color: 'from-blue-500 to-cyan-500' },
                { key: 'experience', label: 'Experience', icon: '💼', color: 'from-green-500 to-emerald-500' },
                { key: 'education', label: 'Education', icon: '🎓', color: 'from-purple-500 to-indigo-500' },
                { key: 'skills', label: 'Skills', icon: '🛠️', color: 'from-orange-500 to-red-500' }
              ].map((stat) => (
                <div 
                  key={stat.key}
                  className={`bg-gradient-to-br ${stat.color} rounded-2xl p-1 transition-all duration-300 hover:scale-105`}
                >
                  <div className="bg-gray-800 rounded-xl p-4 text-center h-full">
                    <div className={`text-2xl font-bold mb-2 ${stats[stat.key] ? 'opacity-100' : 'opacity-60'}`}>
                      {stats[stat.key] ? '✅' : stat.icon}
                    </div>
                    <div className="text-sm text-gray-300 font-medium">{stat.label}</div>
                    <div className="text-xs text-gray-400 mt-1">
                      {stats[stat.key] ? 'Completed' : 'Pending'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Navigation Sidebar - Will be styled in its own component */}
            <NavigationSidebar 
              activeSection={activeSection}
              setActiveSection={setActiveSection}
              formData={formData}
            />

            {/* Main Form Content */}
            <div className="lg:w-3/4 space-y-8">
              {/* Personal Info */}
              <div id="personal" className="scroll-mt-24">
                <PersonalInfo 
                  formData={formData}
                  handleInputChange={handleInputChange}
                  setActiveSection={setActiveSection}
                />
              </div>
              
              {/* Social Links */}
              <div id="social" className="scroll-mt-24">
                <SocialLinks 
                  formData={formData}
                  handleInputChange={handleInputChange}
                  setActiveSection={setActiveSection}
                />
              </div>
              
              {/* Work Experience */}
              <div id="experience" className="scroll-mt-24">
                <WorkExperience 
                  formData={formData}
                  handleInputChange={handleInputChange}
                  addArrayItem={addArrayItem}
                  removeArrayItem={removeArrayItem}
                  setActiveSection={setActiveSection}
                />
              </div>
              
              {/* Education */}
              <div id="education" className="scroll-mt-24">
                <Education 
                  formData={formData}
                  handleInputChange={handleInputChange}
                  addArrayItem={addArrayItem}
                  removeArrayItem={removeArrayItem}
                  setActiveSection={setActiveSection}
                />
              </div>
              
              {/* Projects */}
              <div id="projects" className="scroll-mt-24">
                <Projects 
                  formData={formData}
                  handleInputChange={handleInputChange}
                  addArrayItem={addArrayItem}
                  removeArrayItem={removeArrayItem}
                  setActiveSection={setActiveSection}
                />
              </div>
              
              {/* Skills */}
              <div id="skills" className="scroll-mt-24">
                <Skills 
                  formData={formData}
                  handleInputChange={handleInputChange}
                  addArrayItem={addArrayItem}
                  removeArrayItem={removeArrayItem}
                  setActiveSection={setActiveSection}
                />
              </div>
              
              {/* Certifications */}
              <div id="certifications" className="scroll-mt-24">
                <Certifications 
                  formData={formData}
                  handleInputChange={handleInputChange}
                  addArrayItem={addArrayItem}
                  removeArrayItem={removeArrayItem}
                  setActiveSection={setActiveSection}
                />
              </div>
              
              {/* Languages */}
              <div id="languages" className="scroll-mt-24">
                <Languages 
                  formData={formData}
                  handleInputChange={handleInputChange}
                  addArrayItem={addArrayItem}
                  removeArrayItem={removeArrayItem}
                  setActiveSection={setActiveSection}
                />
              </div>
            </div>
          </div>

          {/* Enhanced Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mt-16 pt-8 border-t border-gray-700/50">
            <button
              onClick={() => navigate('/')}
              className="w-full sm:w-auto px-8 py-4 bg-gray-800/80 hover:bg-gray-700/80 text-white font-semibold rounded-xl transition-all duration-300 border border-gray-600 hover:border-gray-500 flex items-center justify-center backdrop-blur-sm hover:scale-105"
            >
              <span className="mr-3">←</span> Back to Home
            </button>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button
                onClick={() => {
                  setFormData({
                    personalInfo: { name: '', email: '', phone: '', address: '', professionalTitle: '' },
                    socialLinks: { github: '', linkedin: '', portfolio: '', twitter: '' },
                    workExperience: [{ company: '', role: '', duration: '', description: '', achievements: '' }],
                    education: [{ institution: '', degree: '', year: '', gpa: '', honors: '' }],
                    projects: [{ projectName: '', liveUrl: '', githubLink: '', technologies: '', description: '' }],
                    skills: [''],
                    certifications: [''],
                    languages: [''],
                    summary: ''
                  });
                }}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg border border-red-500/30"
              >
                Clear All Data
              </button>
              
              <button
                onClick={saveResume}
                disabled={isLoading || !formData.personalInfo.name.trim()}
                className="w-full sm:w-auto px-12 py-4 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-500 hover:to-gray-600 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center border border-gray-500/30 backdrop-blur-sm"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <span className="mr-3">🚀</span>
                    Continue to Templates
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="mt-8 text-center">
            <div className="inline-flex items-center space-x-2 text-gray-400 text-sm">
              <div className={`w-3 h-3 rounded-full ${currentStep >= 1 ? 'bg-green-500' : 'bg-gray-600'}`}></div>
              <span>Fill Details</span>
              <div className="w-12 h-0.5 bg-gray-600"></div>
              <div className={`w-3 h-3 rounded-full ${currentStep >= 2 ? 'bg-green-500' : 'bg-gray-600'}`}></div>
              <span>Choose Template</span>
              <div className="w-12 h-0.5 bg-gray-600"></div>
              <div className={`w-3 h-3 rounded-full ${currentStep >= 3 ? 'bg-green-500' : 'bg-gray-600'}`}></div>
              <span>Download PDF</span>
            </div>
          </div>
        </div>
      ) : (
        <TemplateSelection 
          resumeId={resumeId}
          formData={formData}
          generatePDF={generatePDF}
          setCurrentStep={setCurrentStep}
          isLoading={isLoading}
        />
      )}
    </div>
  );
};

export default Dashboard;