import React from 'react';

const PersonalInfo = ({ formData, handleInputChange, setActiveSection }) => {
  return (
    <div id="personal" className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 shadow-2xl">
      {/* Header */}
      <div className="flex items-center mb-8">
        <div className="w-14 h-14 bg-gradient-to-br from-gray-600 to-gray-500 rounded-2xl flex items-center justify-center mr-5 border border-gray-600">
          <span className="text-white text-2xl">👤</span>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Personal Information</h2>
          <p className="text-gray-400 text-lg">Tell us about yourself</p>
        </div>
      </div>
      
      {/* Form Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
              Full Name <span className="text-gray-500 ml-1">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.personalInfo.name}
              onChange={(e) => handleInputChange('personalInfo', 'name', e.target.value)}
              className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg"
              placeholder="Johnathan Doe"
            />
          </div>
          
          {/* Professional Title */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
              Professional Title
            </label>
            <input
              type="text"
              value={formData.personalInfo.professionalTitle}
              onChange={(e) => handleInputChange('personalInfo', 'professionalTitle', e.target.value)}
              className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg"
              placeholder="Senior Software Engineer"
            />
          </div>
        </div>
        
        {/* Right Column */}
        <div className="space-y-6">
          {/* Email Address */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
              Email Address
            </label>
            <input
              type="email"
              value={formData.personalInfo.email}
              onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
              className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg"
              placeholder="john.doe@professional.com"
            />
          </div>
          
          {/* Phone and Location */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
                Phone
              </label>
              <input
                type="tel"
                value={formData.personalInfo.phone}
                onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
                className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg"
                placeholder="+1 (555) 123-4567"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
                Location
              </label>
              <input
                type="text"
                value={formData.personalInfo.address}
                onChange={(e) => handleInputChange('personalInfo', 'address', e.target.value)}
                className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg"
                placeholder="San Francisco, CA"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Professional Summary - Full Width Below Grid */}
      <div className="mt-8">
        <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
          Professional Summary
        </label>
        <textarea
          value={formData.personalInfo.summary || ''}
          onChange={(e) => handleInputChange('personalInfo', 'summary', e.target.value)}
          rows={4}
          className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg resize-vertical"
          placeholder="Experienced professional with 5+ years in software development. Specialized in full-stack development, cloud architecture, and team leadership. Passionate about creating scalable solutions and mentoring junior developers..."
        />
        <p className="text-gray-500 text-sm mt-2">
          Write a brief overview of your professional background, skills, and career objectives (2-3 sentences recommended)
        </p>
      </div>

      {/* Required Field Note */}
      <div className="mt-8 pt-6 border-t border-gray-700/30">
        <p className="text-gray-500 text-sm text-center">
          <span className="text-gray-400">*</span> indicates required field
        </p>
      </div>
    </div>
  );
};

export default PersonalInfo;