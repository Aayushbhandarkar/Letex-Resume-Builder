import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const TemplateSelection = ({ resumeId, formData, generatePDF, setCurrentStep, isLoading }) => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef([]);
  const backButtonRef = useRef(null);
  const imagesRef = useRef([]);

  // Add images to public folder: public/images/templates/
  const templateImages = {
    modern: '/images/templates/modern-preview.png',
    executive: '/images/templates/executive-preview.png', 
    creative: '/images/templates/creative-preview.png',
    technical: '/images/templates/technical-preview.png',
    corporate: '/images/templates/corporate-preview.png'
  };

  useEffect(() => {
    const tl = gsap.timeline();

    // Container animation
    tl.fromTo(containerRef.current,
      { 
        opacity: 0,
        scale: 0.95
      },
      { 
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "power2.out"
      }
    );

    // Header animation with bounce
    tl.fromTo(titleRef.current, 
      { 
        opacity: 0, 
        y: 80,
        rotationX: -20,
        scale: 0.8
      },
      { 
        opacity: 1, 
        y: 0,
        rotationX: 0,
        scale: 1,
        duration: 1.2,
        ease: "back.out(2.5)"
      },
      "-=0.5"
    );

    // ONE-TIME FLIP ANIMATION - Only on page load/refresh
    tl.fromTo(cardsRef.current,
      {
        opacity: 0,
        y: 150,
        rotationY: 180, // Start flipped
        rotationX: 45,
        scale: 0.5,
        transformOrigin: "center center"
      },
      {
        opacity: 1,
        y: 0,
        rotationY: 0, // Complete the flip
        rotationX: 0,
        scale: 1,
        duration: 1.5,
        stagger: {
          amount: 1.2,
          from: "random",
          grid: "auto"
        },
        ease: "back.out(1.7)"
      },
      "-=0.8"
    );

    // Image-specific animations
    tl.fromTo(imagesRef.current,
      {
        rotation: -10,
        scale: 1.3,
        opacity: 0.8
      },
      {
        rotation: 0,
        scale: 1,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: "power2.out"
      },
      "-=1"
    );

    // Back button animation with slide
    tl.fromTo(backButtonRef.current,
      {
        opacity: 0,
        scale: 0.8,
        x: -50,
        rotation: -5
      },
      {
        opacity: 1,
        scale: 1,
        x: 0,
        rotation: 0,
        duration: 0.8,
        ease: "elastic.out(1.2, 0.5)"
      },
      "-=0.5"
    );

    // Hover animations only - no continuous floating
    cardsRef.current.forEach((card, index) => {
      if (card) {
        const image = card.querySelector('.template-image');
        const content = card.querySelector('.template-content');
        const overlay = card.querySelector('.template-overlay');
        const tag = card.querySelector('.template-tag');
        const text = card.querySelector('.template-text');
        
        card.addEventListener('mouseenter', () => {
          const hoverTl = gsap.timeline();
          
          hoverTl.to(card, {
            y: -20,
            rotationY: 10,
            rotationX: 5,
            scale: 1.08,
            duration: 0.5,
            ease: "power2.out"
          })
          .to(image, {
            scale: 1.15,
            rotation: 1,
            duration: 0.6,
            ease: "power2.out"
          }, 0)
          .to(content, {
            y: -10,
            duration: 0.4,
            ease: "power2.out"
          }, 0)
          .to(overlay, {
            opacity: 1,
            duration: 0.3
          }, 0)
          .to(tag, {
            scale: 1.2,
            y: -2,
            duration: 0.3,
            ease: "back.out(2)"
          }, 0)
          .to(text, {
            y: -8,
            duration: 0.4
          }, 0)
          .to(card, {
            boxShadow: "0 40px 80px rgba(255,255,255,0.25)",
            duration: 0.3
          }, 0);
        });

        card.addEventListener('mouseleave', () => {
          const leaveTl = gsap.timeline();
          
          leaveTl.to(card, {
            y: 0,
            rotationY: 0,
            rotationX: 0,
            scale: 1,
            duration: 0.5,
            ease: "power2.out"
          })
          .to(image, {
            scale: 1,
            rotation: 0,
            duration: 0.6,
            ease: "power2.out"
          }, 0)
          .to(content, {
            y: 0,
            duration: 0.4,
            ease: "power2.out"
          }, 0)
          .to(overlay, {
            opacity: 0,
            duration: 0.3
          }, 0)
          .to(tag, {
            scale: 1,
            y: 0,
            duration: 0.3
          }, 0)
          .to(text, {
            y: 0,
            duration: 0.4
          }, 0)
          .to(card, {
            boxShadow: "0 15px 50px rgba(0,0,0,0.15)",
            duration: 0.3
          }, 0);
        });
      }
    });

  }, []); // Empty dependency array ensures it runs only once

  const templates = [
    {
      id: 'modern',
      name: 'Modern Professional',
      description: 'Tech & Corporate Roles',
      tag: 'POPULAR CHOICE',
      features: [
        'Clean, contemporary design',
        'Professional typography', 
        'ATS optimized layout'
      ]
    },
    {
      id: 'executive',
      name: 'Executive',
      description: 'Leadership & Management',
      tag: 'EXECUTIVE',
      features: [
        'Sophisticated layout',
        'Leadership focused',
        'Corporate friendly'
      ]
    },
    {
      id: 'creative',
      name: 'Creative',
      description: 'Design & Creative Roles',
      tag: 'CREATIVE',
      features: [
        'Two-column layout',
        'Visual hierarchy',
        'Modern aesthetics'
      ]
    },
    {
      id: 'technical',
      name: 'Technical',
      description: 'Developers & Engineers',
      tag: 'TECHNICAL',
      features: [
        'Developer focused',
        'Skills emphasized',
        'Project showcase'
      ]
    },
    {
      id: 'corporate',
      name: 'Corporate',
      description: 'Traditional Business',
      tag: 'CORPORATE', 
      features: [
        'Traditional layout',
        'Business professional',
        'Conservative design'
      ]
    }
  ];

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-8 sm:py-12 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-1/3 w-60 h-60 bg-cyan-500/10 rounded-full blur-2xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 
            ref={titleRef}
            className="text-5xl sm:text-7xl font-bold mb-8 bg-gradient-to-r from-white via-gray-200 to-gray-300 bg-clip-text text-transparent"
            style={{
              transformStyle: 'preserve-3d'
            }}
          >
            Choose Your Template
          </h1>
          <p className="text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Select the perfect template that showcases your professional journey
          </p>
        </div>

        {/* Templates Grid - With One-Time Flip Animation */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-12 mb-20">
          {templates.map((template, index) => (
            <div
              key={template.id}
              ref={el => cardsRef.current[index] = el}
              className="relative group cursor-pointer rounded-3xl overflow-hidden"
              style={{
                transformStyle: 'preserve-3d',
                perspective: '1000px'
              }}
            >
              {/* Template Image - Full Display, No Box */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  ref={el => imagesRef.current[index] = el}
                  src={templateImages[template.id]}
                  alt={`${template.name} Template Preview`}
                  className="template-image w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110 rounded-3xl"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    const fallback = e.target.nextSibling;
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
                
                {/* Fallback for missing images */}
                <div 
                  className="hidden absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 flex items-center justify-center text-center p-12 rounded-3xl"
                >
                  <div>
                    <div className="text-4xl font-bold text-white mb-4">{template.name}</div>
                    <div className="text-xl text-gray-300">{template.description}</div>
                  </div>
                </div>

                {/* Overlay - Only on hover */}
                <div className="template-overlay absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-500 rounded-3xl"></div>

                {/* Template Tag */}
                <div className="template-tag absolute top-6 left-6 bg-white/20 backdrop-blur-lg rounded-2xl px-4 py-2 border border-white/30">
                  <span className="text-white text-sm font-bold tracking-wider">{template.tag}</span>
                </div>

                {/* Template Name & Description */}
                <div className="template-text absolute bottom-6 left-6 right-6">
                  <h3 className="text-3xl font-bold text-white mb-3 drop-shadow-2xl">{template.name}</h3>
                  <p className="text-xl text-gray-200 drop-shadow-2xl mb-4">{template.description}</p>
                </div>
              </div>

              {/* Content Section */}
              <div className="template-content mt-6">
                <div className="space-y-4 mb-6">
                  {template.features.map((feature, featureIndex) => (
                    <div 
                      key={featureIndex}
                      className="flex items-center text-gray-300 group-hover:text-white transition-colors duration-300 text-lg"
                    >
                      <div className="w-2 h-2 bg-gray-400 rounded-full mr-4 group-hover:bg-white transition-colors duration-300"></div>
                      {feature}
                    </div>
                  ))}
                </div>
                
                {/* Select Button */}
                <button
                  onClick={() => generatePDF(template.id)}
                  disabled={isLoading}
                  className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-5 rounded-2xl transition-all duration-300 transform group-hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed backdrop-blur-lg relative overflow-hidden group/btn text-lg"
                >
                  <span className="relative z-10">
                    {isLoading ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Generating...
                      </span>
                    ) : (
                      `Use ${template.name}`
                    )}
                  </span>
                  
                  {/* Button Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-800"></div>
                </button>
              </div>

              {/* Card Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none rounded-3xl"></div>
            </div>
          ))}
        </div>

        {/* Back Button */}
        <div className="text-center mb-16">
          <button
            ref={backButtonRef}
            onClick={() => setCurrentStep(1)}
            className="px-10 py-5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-2xl transition-all duration-300 border border-white/20 hover:border-white/30 flex items-center mx-auto backdrop-blur-lg hover:scale-110 group/back relative overflow-hidden text-xl"
          >
            <span className="mr-4 transform group-hover/back:-translate-x-2 transition-transform duration-300 text-2xl">←</span>
            Back to Information
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover/back:translate-x-[100%] transition-transform duration-700"></div>
          </button>
        </div>

        {/* Features Info */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="text-center">
            <h3 className="text-3xl font-semibold text-gray-300 mb-8 bg-gradient-to-r from-gray-300 to-gray-400 bg-clip-text text-transparent">All Templates Include:</h3>
            <div className="flex flex-wrap justify-center gap-8 max-w-4xl mx-auto">
              {[
                { icon: '🚀', text: 'ATS Optimized' },
                { icon: '🎨', text: 'Professional Design' },
                { icon: '📱', text: 'Mobile Responsive' },
                { icon: '⚡', text: 'Fast Loading' },
                { icon: '🎯', text: 'Easy Customization' }
              ].map((item, index) => (
                <div 
                  key={index}
                  className="flex items-center text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-110 text-lg font-medium"
                >
                  <span className="mr-3 text-2xl">{item.icon}</span> 
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 bg-gray-300/50 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 25 + 15}s linear infinite`,
              animationDelay: `${Math.random() * 8}s`
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg) scale(1);
            opacity: 0.3;
          }
          25% { 
            transform: translateY(-50px) rotate(90deg) scale(1.3);
            opacity: 0.7;
          }
          50% { 
            transform: translateY(-100px) rotate(180deg) scale(1);
            opacity: 1;
          }
          75% { 
            transform: translateY(-50px) rotate(270deg) scale(0.7);
            opacity: 0.7;
          }
        }
      `}</style>
    </div>
  );
};

export default TemplateSelection;