import React from 'react';

const NavigationSidebar = ({ activeSection, setActiveSection, formData }) => {
  const navigationItems = [
    { id: 'personal', label: 'Personal Info', icon: '👤' },
    { id: 'social', label: 'Social Links', icon: '🔗' },
    { id: 'experience', label: 'Work Experience', icon: '💼' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'projects', label: 'Projects', icon: '🚀' },
    { id: 'skills', label: 'Skills', icon: '🛠️' },
    { id: 'certifications', label: 'Certifications', icon: '🏆' },
    { id: 'languages', label: 'Languages', icon: '🌐' }
  ];

  const getSectionCompletion = (sectionId) => {
    const section = formData[sectionId];
    if (!section) return false;
    
    if (Array.isArray(section)) {
      return section.some(item => 
        typeof item === 'object' 
          ? Object.values(item).some(val => val && val.toString().trim())
          : item && item.toString().trim()
      );
    } else {
      return Object.values(section).some(val => val && val.toString().trim());
    }
  };

  const completedSections = navigationItems.filter(item => getSectionCompletion(item.id)).length;

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6 sticky top-6 shadow-2xl">
      {/* Header */}
      <div className="flex items-center mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-gray-600 to-gray-500 rounded-2xl flex items-center justify-center mr-4 border border-gray-600">
          <span className="text-white text-xl">📋</span>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white">Resume Sections</h3>
          <p className="text-gray-400 text-sm">Complete all sections for best results</p>
        </div>
      </div>
      
      {/* Navigation Items */}
      <nav className="space-y-3 mb-6">
        {navigationItems.map(item => {
          const isCompleted = getSectionCompletion(item.id);
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id);
                document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`w-full text-left p-4 rounded-xl transition-all duration-300 flex items-center justify-between group ${
                activeSection === item.id 
                  ? 'bg-gray-700/80 text-white shadow-lg border border-gray-500/50' 
                  : 'text-gray-300 hover:bg-gray-700/50 hover:text-white border border-transparent hover:border-gray-600/50'
              } backdrop-blur-sm`}
            >
              <span className="flex items-center">
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center mr-4 text-lg ${
                  activeSection === item.id 
                    ? 'bg-gradient-to-br from-gray-500 to-gray-400' 
                    : 'bg-gradient-to-br from-gray-600 to-gray-500'
                } border border-gray-500`}>
                  {item.icon}
                </span>
                <span className="font-medium text-base">{item.label}</span>
              </span>
              
              <div className="flex items-center space-x-2">
                {isCompleted && (
                  <span className="w-3 h-3 bg-green-500 rounded-full border border-green-400 shadow-sm"></span>
                )}
                <span className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  activeSection === item.id ? 'bg-white opacity-100' : 'bg-gray-500 opacity-0 group-hover:opacity-100'
                }`}></span>
              </div>
            </button>
          );
        })}
      </nav>
      
      {/* Progress Indicator */}
      <div className="p-5 bg-gray-700/30 rounded-2xl border border-gray-600/50 backdrop-blur-sm">
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-300 font-medium text-base">Completion Progress</span>
          <span className="text-white font-bold text-lg">{completedSections}/8</span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-600/50 rounded-full h-3 mb-3 border border-gray-500/30">
          <div 
            className="bg-gradient-to-r from-green-500 to-emerald-400 h-3 rounded-full transition-all duration-700 shadow-lg"
            style={{ width: `${(completedSections / 8) * 100}%` }}
          ></div>
        </div>
        
        {/* Progress Text */}
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Sections completed</span>
          <span className="text-green-400 font-semibold">
            {Math.round((completedSections / 8) * 100)}%
          </span>
        </div>
        
        {/* Motivational Message */}
        <div className="mt-3 pt-3 border-t border-gray-600/30">
          <p className="text-gray-500 text-xs text-center">
            {completedSections === 8 
              ? '🎉 All sections completed! Ready to build your resume.' 
              : completedSections >= 6 
                ? 'Almost there! Just a few more sections to go.' 
                : completedSections >= 3 
                  ? 'Great progress! Keep going.' 
                  : 'Start by filling your personal information.'
            }
          </p>
        </div>
      </div>

      {/* Quick Tips */}
      <div className="mt-4 p-4 bg-gradient-to-br from-gray-700/50 to-gray-600/30 rounded-xl border border-gray-600/30">
        <p className="text-gray-400 text-xs text-center">
          💡 <strong>Tip:</strong> Fill at least 4 sections for a strong resume
        </p>
      </div>
    </div>
  );
};

export default NavigationSidebar;