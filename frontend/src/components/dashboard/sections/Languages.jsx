import React from 'react';

const Languages = ({ formData, handleInputChange, addArrayItem, removeArrayItem, setActiveSection }) => {
  return (
    <div id="languages" className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-6">
        <div className="flex items-center">
          <div className="w-14 h-14 bg-gradient-to-br from-gray-600 to-gray-500 rounded-2xl flex items-center justify-center mr-5 border border-gray-600">
            <span className="text-white text-2xl">🌐</span>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Languages</h2>
            <p className="text-gray-400 text-lg">Languages you speak and proficiency levels</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => addArrayItem('languages', '')}
          className="px-8 py-4 bg-gray-700 hover:bg-gray-600 border border-gray-600 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center backdrop-blur-sm"
        >
          <span className="text-lg mr-3">+</span> Add Language
        </button>
      </div>
      
      {/* Languages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {formData.languages.map((language, index) => (
          <div key={index} className="relative group">
            <div className="p-6 bg-gray-700/30 rounded-2xl border border-gray-600/50 hover:border-gray-500/50 transition-all duration-300 backdrop-blur-sm">
              {/* Item Header */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white flex items-center">
                  <span className="w-8 h-8 bg-gradient-to-br from-gray-600 to-gray-500 rounded-full flex items-center justify-center text-xs font-bold mr-3 border border-gray-500">
                    {index + 1}
                  </span>
                  Language
                </h3>
                {formData.languages.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeArrayItem('languages', index)}
                    className="w-8 h-8 bg-gray-600 hover:bg-gray-500 text-white rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 border border-gray-500"
                    title="Remove language"
                  >
                    ×
                  </button>
                )}
              </div>
              
              {/* Language Input */}
              <input
                type="text"
                value={language}
                onChange={(e) => handleInputChange('languages', index, e.target.value, index)}
                className="w-full px-4 py-3 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-base"
                placeholder="English (Native), Spanish (Intermediate)..."
              />
            </div>
          </div>
        ))}
      </div>

      {/* Optional Note */}
      <div className="mt-8 pt-6 border-t border-gray-700/30">
        <p className="text-gray-500 text-sm text-center">
          Include language proficiency levels - Native, Fluent, Intermediate, Basic
        </p>
      </div>
    </div>
  );
};

export default Languages;