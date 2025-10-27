import React from 'react';

const WorkExperience = ({ formData, handleInputChange, addArrayItem, removeArrayItem, setActiveSection }) => {
  return (
    <div id="work" className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-6">
        <div className="flex items-center">
          <div className="w-14 h-14 bg-gradient-to-br from-gray-600 to-gray-500 rounded-2xl flex items-center justify-center mr-5 border border-gray-600">
            <span className="text-white text-2xl">💼</span>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Work Experience</h2>
            <p className="text-gray-400 text-lg">Showcase your professional journey</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => addArrayItem('workExperience', { 
            company: '', 
            role: '', 
            duration: '', 
            description: '',
            achievements: '' 
          })}
          className="px-8 py-4 bg-gray-700 hover:bg-gray-600 border border-gray-600 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center backdrop-blur-sm"
        >
          <span className="text-lg mr-3">+</span> Add Experience
        </button>
      </div>
      
      {/* Experience Items */}
      {formData.workExperience.map((exp, index) => (
        <div key={index} className="mb-8 p-8 bg-gray-700/30 rounded-2xl border border-gray-600/50 hover:border-gray-500/50 transition-all duration-300 backdrop-blur-sm">
          {/* Item Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <h3 className="text-xl font-semibold text-white flex items-center">
              <span className="w-10 h-10 bg-gradient-to-br from-gray-600 to-gray-500 rounded-full flex items-center justify-center text-sm font-bold mr-4 border border-gray-500">
                {index + 1}
              </span>
              Professional Experience #{index + 1}
            </h3>
            {formData.workExperience.length > 1 && (
              <button
                type="button"
                onClick={() => removeArrayItem('workExperience', index)}
                className="px-6 py-3 bg-gray-600 hover:bg-gray-500 text-white rounded-xl transition-all duration-300 flex items-center border border-gray-500"
              >
                <span className="mr-3">🗑️</span> Remove
              </button>
            )}
          </div>
          
          {/* Form Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
                  Company / Organization
                </label>
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) => handleInputChange('workExperience', 'company', e.target.value, index)}
                  className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg"
                  placeholder="Google, Microsoft, Amazon, etc."
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
                  Job Title / Role
                </label>
                <input
                  type="text"
                  value={exp.role}
                  onChange={(e) => handleInputChange('workExperience', 'role', e.target.value, index)}
                  className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg"
                  placeholder="Senior Software Engineer, Product Manager, etc."
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
                  Employment Duration
                </label>
                <input
                  type="text"
                  value={exp.duration}
                  onChange={(e) => handleInputChange('workExperience', 'duration', e.target.value, index)}
                  className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg"
                  placeholder="Jan 2020 - Present | 2 years 8 months"
                />
              </div>
            </div>
            
            {/* Right Column */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
                  Role Description & Responsibilities
                </label>
                <textarea
                  value={exp.description}
                  onChange={(e) => handleInputChange('workExperience', 'description', e.target.value, index)}
                  rows={4}
                  className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg resize-vertical"
                  placeholder="Describe your key responsibilities, team size, projects you worked on..."
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
                  Key Achievements
                </label>
                <textarea
                  value={exp.achievements}
                  onChange={(e) => handleInputChange('workExperience', 'achievements', e.target.value, index)}
                  rows={3}
                  className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg resize-vertical"
                  placeholder="Quantifiable achievements, awards, successful projects..."
                />
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Optional Note */}
      <div className="mt-8 pt-6 border-t border-gray-700/30">
        <p className="text-gray-500 text-sm text-center">
          List your most recent and relevant professional experiences first
        </p>
      </div>
    </div>
  );
};

export default WorkExperience;