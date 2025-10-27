import React from 'react';

const SocialLinks = ({ formData, handleInputChange, setActiveSection }) => {
  return (
    <div id="social" className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 shadow-2xl">
      {/* Header */}
      <div className="flex items-center mb-8">
        <div className="w-14 h-14 bg-gradient-to-br from-gray-600 to-gray-500 rounded-2xl flex items-center justify-center mr-5 border border-gray-600">
          <span className="text-white text-2xl">🔗</span>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Social & Professional Links</h2>
          <p className="text-gray-400 text-lg">Connect your online presence</p>
        </div>
      </div>
      
      {/* Form Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          {/* LinkedIn Profile */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
              <span className="flex items-center">
                <span className="mr-3 text-lg">💼</span> 
                LinkedIn Profile
              </span>
            </label>
            <input
              type="url"
              value={formData.socialLinks.linkedin}
              onChange={(e) => handleInputChange('socialLinks', 'linkedin', e.target.value)}
              className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg"
              placeholder="https://linkedin.com/in/yourname"
            />
          </div>
          
          {/* GitHub Profile */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
              <span className="flex items-center">
                <span className="mr-3 text-lg">🐙</span> 
                GitHub Profile
              </span>
            </label>
            <input
              type="url"
              value={formData.socialLinks.github}
              onChange={(e) => handleInputChange('socialLinks', 'github', e.target.value)}
              className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg"
              placeholder="https://github.com/username"
            />
          </div>
        </div>
        
        {/* Right Column */}
        <div className="space-y-6">
          {/* Portfolio Website */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
              <span className="flex items-center">
                <span className="mr-3 text-lg">🌐</span> 
                Portfolio Website
              </span>
            </label>
            <input
              type="url"
              value={formData.socialLinks.portfolio}
              onChange={(e) => handleInputChange('socialLinks', 'portfolio', e.target.value)}
              className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg"
              placeholder="https://yourportfolio.com"
            />
          </div>
          
          {/* Twitter/X Profile */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
              <span className="flex items-center">
                <span className="mr-3 text-lg">🐦</span> 
                Twitter/X Profile
              </span>
            </label>
            <input
              type="url"
              value={formData.socialLinks.twitter}
              onChange={(e) => handleInputChange('socialLinks', 'twitter', e.target.value)}
              className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg"
              placeholder="https://twitter.com/username"
            />
          </div>
        </div>
      </div>

      {/* Optional Note */}
      <div className="mt-8 pt-6 border-t border-gray-700/30">
        <p className="text-gray-500 text-sm text-center">
          All social links are optional - add what you're comfortable sharing
        </p>
      </div>
    </div>
  );
};

export default SocialLinks;