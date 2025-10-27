import React from 'react';

const Certifications = ({ formData, handleInputChange, addArrayItem, removeArrayItem, setActiveSection }) => {
  return (
    <div id="certifications" className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-6">
        <div className="flex items-center">
          <div className="w-14 h-14 bg-gradient-to-br from-gray-600 to-gray-500 rounded-2xl flex items-center justify-center mr-5 border border-gray-600">
            <span className="text-white text-2xl">🏆</span>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Certifications</h2>
            <p className="text-gray-400 text-lg">Professional certifications and achievements</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => addArrayItem('certifications', '')}
          className="px-8 py-4 bg-gray-700 hover:bg-gray-600 border border-gray-600 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center backdrop-blur-sm"
        >
          <span className="text-lg mr-3">+</span> Add Certification
        </button>
      </div>
      
      {/* Certification Items */}
      {formData.certifications.map((cert, index) => (
        <div key={index} className="mb-6 p-6 bg-gray-700/30 rounded-2xl border border-gray-600/50 hover:border-gray-500/50 transition-all duration-300 backdrop-blur-sm">
          {/* Item Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <h3 className="text-xl font-semibold text-white flex items-center">
              <span className="w-10 h-10 bg-gradient-to-br from-gray-600 to-gray-500 rounded-full flex items-center justify-center text-sm font-bold mr-4 border border-gray-500">
                {index + 1}
              </span>
              Certification #{index + 1}
            </h3>
            {formData.certifications.length > 1 && (
              <button
                type="button"
                onClick={() => removeArrayItem('certifications', index)}
                className="px-6 py-3 bg-gray-600 hover:bg-gray-500 text-white rounded-xl transition-all duration-300 flex items-center border border-gray-500"
              >
                <span className="mr-3">🗑️</span> Remove
              </button>
            )}
          </div>
          
          {/* Certification Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
              Certification Name
            </label>
            <input
              type="text"
              value={cert}
              onChange={(e) => handleInputChange('certifications', index, e.target.value, index)}
              className="w-full px-5 py-4 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-all duration-300 backdrop-blur-sm text-lg"
              placeholder="AWS Certified Solutions Architect, Google Professional Cloud Architect, etc."
            />
          </div>
        </div>
      ))}

      {/* Optional Note */}
      <div className="mt-8 pt-6 border-t border-gray-700/30">
        <p className="text-gray-500 text-sm text-center">
          Add professional certifications that validate your skills and expertise
        </p>
      </div>
    </div>
  );
};

export default Certifications;