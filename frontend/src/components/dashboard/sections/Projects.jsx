import React from 'react';

const Projects = ({ formData, handleInputChange, addArrayItem, removeArrayItem, setActiveSection }) => {
  return (
    <div id="projects" className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-6">
        <div className="flex items-center">
          <div className="w-14 h-14 bg-gradient-to-br from-gray-600 to-gray-500 rounded-2xl flex items-center justify-center mr-5 border border-gray-600">
            <span className="text-white text-2xl">🚀</span>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Projects</h2>
            <p className="text-gray-400 text-lg">Showcase your work and contributions</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => addArrayItem('projects', { 
            projectName: '', 
            liveUrl: '', 
            githubLink: '',
            technologies: '',
            description: ''
          })}
          className="px-8 py-4 bg-gray-700 hover:bg-gray-600 border border-gray-600 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center backdrop-blur-sm"
        >
          <span className="text-lg mr-3">+</span> Add Project
        </button>
      </div>
      
      {/* Project Items */}
      {formData.projects.map((project, index) => (
        <div key={index} className="mb-8 p-8 bg-gray-700/30 rounded-2xl border border-gray-600/50 hover:border-gray-500/50 transition-all duration-300 backdrop-blur-sm">
          {/* Item Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <h3 className="text-xl font-semibold text-white flex items-center">
              <span className="w-10 h-10 bg-gradient-to-br from-gray-600 to-gray-500 rounded-full flex items-center justify-center text-sm font-bold mr-4 border border-gray-500">
                {index + 1}
              </span>
              Project #{index + 1}
            </h3>
            {formData.projects.length > 1 && (
              <button
                type="button"
                onClick={() => removeArrayItem('projects', index)}
                className="px-6 py-3 bg-gray-600 hover:bg-gray-500 text-white rounded-xl transition-all duration-300 flex items-center border border-gray-500"
              >
                <span className="mr-3">🗑️</span> Remove
              </button>
            )}
          </div>
          
          {/* Form Grid */}
          <div className="space-y-6">
            {/* Project Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
                Project Name
              </label>
              <input
                type="text"
                value={project.projectName}
                onChange={(e) => handleInputChange('projects', 'projectName', e.target.value, index)}
                className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg"
                placeholder="E-Commerce Platform, Mobile App, AI Chatbot..."
              />
            </div>

            {/* URLs Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
                  Live Demo URL
                </label>
                <input
                  type="url"
                  value={project.liveUrl}
                  onChange={(e) => handleInputChange('projects', 'liveUrl', e.target.value, index)}
                  className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg"
                  placeholder="https://your-project-demo.com"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
                  GitHub Repository
                </label>
                <input
                  type="url"
                  value={project.githubLink}
                  onChange={(e) => handleInputChange('projects', 'githubLink', e.target.value, index)}
                  className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg"
                  placeholder="https://github.com/username/project"
                />
              </div>
            </div>

            {/* Technologies */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
                Technologies Used
              </label>
              <input
                type="text"
                value={project.technologies}
                onChange={(e) => handleInputChange('projects', 'technologies', e.target.value, index)}
                className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg"
                placeholder="React, Node.js, MongoDB, AWS, Docker..."
              />
            </div>

            {/* Project Description */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
                Project Description
              </label>
              <textarea
                value={project.description}
                onChange={(e) => handleInputChange('projects', 'description', e.target.value, index)}
                rows={4}
                className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg resize-vertical"
                placeholder="Describe the project purpose, your role, challenges solved, and impact..."
              />
            </div>
          </div>
        </div>
      ))}

      {/* Optional Note */}
      <div className="mt-8 pt-6 border-t border-gray-700/30">
        <p className="text-gray-500 text-sm text-center">
          Showcase your best projects - include live demos and code repositories
        </p>
      </div>
    </div>
  );
};

export default Projects;