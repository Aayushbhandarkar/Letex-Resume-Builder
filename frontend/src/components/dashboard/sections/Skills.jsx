import React from 'react';

const Skills = ({ formData, handleInputChange, addArrayItem, removeArrayItem, setActiveSection }) => {
  return (
    <div id="skills" className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-6">
        <div className="flex items-center">
          <div className="w-14 h-14 bg-gradient-to-br from-gray-600 to-gray-500 rounded-2xl flex items-center justify-center mr-5 border border-gray-600">
            <span className="text-white text-2xl">🛠️</span>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Technical Skills</h2>
            <p className="text-gray-400 text-lg">Your technical expertise and abilities</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => addArrayItem('skills', '')}
          className="px-8 py-4 bg-gray-700 hover:bg-gray-600 border border-gray-600 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center backdrop-blur-sm"
        >
          <span className="text-lg mr-3">+</span> Add Skill
        </button>
      </div>
      
      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {formData.skills.map((skill, index) => (
          <div key={index} className="relative group">
            <input
              type="text"
              value={skill}
              onChange={(e) => handleInputChange('skills', index, e.target.value, index)}
              className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg group-hover:border-gray-500/50"
              placeholder="JavaScript, Python, React..."
            />
            {formData.skills.length > 1 && (
              <button
                type="button"
                onClick={() => removeArrayItem('skills', index)}
                className="absolute -top-3 -right-3 w-8 h-8 bg-gray-600 hover:bg-gray-500 text-white rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 opacity-0 group-hover:opacity-100 border border-gray-500 shadow-lg"
                title="Remove skill"
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>
      
      {/* Skill Categories Suggestions */}
      <div className="p-6 bg-gray-700/30 rounded-2xl border border-gray-600/50 backdrop-blur-sm">
        <h4 className="text-lg font-semibold text-gray-300 mb-4 flex items-center">
          <span className="mr-3">💡</span>
          Common Skill Categories
        </h4>
        <div className="flex flex-wrap gap-3">
          {['JavaScript', 'Python', 'React', 'Node.js', 'AWS', 'Docker', 'SQL', 'Git', 'TypeScript', 'MongoDB', 'Express.js', 'REST APIs'].map(skill => (
            <span 
              key={skill}
              className="px-4 py-2 bg-gray-600/50 hover:bg-gray-500/50 text-gray-300 rounded-xl text-base cursor-pointer transition-all duration-300 border border-gray-500/50 hover:border-gray-400/50 hover:scale-105 backdrop-blur-sm"
              onClick={() => addArrayItem('skills', skill)}
            >
              {skill} +
            </span>
          ))}
        </div>
      </div>

      {/* Optional Note */}
      <div className="mt-8 pt-6 border-t border-gray-700/30">
        <p className="text-gray-500 text-sm text-center">
          Add your technical skills - include programming languages, frameworks, tools, and technologies
        </p>
      </div>
    </div>
  );
};

export default Skills;