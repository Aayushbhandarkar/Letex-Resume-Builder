import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';

// GSAP plugins register
gsap.registerPlugin(Draggable);

const LandingPage = () => {
  const navigate = useNavigate();
  
  // All refs for animations
  const heroRef = useRef(null);
  const moonRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const featuresRef = useRef(null);
  const cardRef = useRef(null);
  const templatesRef = useRef(null);
  const templateCardsRef = useRef([]);
  const particlesRef = useRef([]);

  // Template images data
  const templateImages = [
    {
      id: 'modern',
      name: 'Modern',
      image: '/images/templates/modern-preview.png',
      category: 'Professional'
    },
    {
      id: 'executive',
      name: 'Executive', 
      image: '/images/templates/executive-preview.png',
      category: 'Leadership'
    },
    {
      id: 'creative',
      name: 'Creative',
      image: '/images/templates/creative-preview.png',
      category: 'Design'
    },
    {
      id: 'technical',
      name: 'Technical',
      image: '/images/templates/technical-preview.png',
      category: 'Developer'
    }
  ];

  useEffect(() => {
    // === MAIN ANIMATION TIMELINE ===
    const masterTL = gsap.timeline();
    
    // 1. Moon entrance with glow effect
    masterTL.fromTo(moonRef.current, 
      { 
        opacity: 0, 
        scale: 0.3,
        rotation: -45,
        x: 200
      },
      { 
        opacity: 1, 
        scale: 1, 
        rotation: 0,
        x: 0,
        duration: 2.5, 
        ease: "elastic.out(1.2, 0.5)",
        immediateRender: false
      }
    );

    // 2. Title animation - split into characters
    const titleElement = titleRef.current;
    const titleChars = titleElement.textContent.split('');
    titleElement.innerHTML = titleChars.map(char => 
      `<span class="char">${char === ' ' ? '&nbsp;' : char}</span>`
    ).join('');

    masterTL.fromTo('.char', 
      { 
        opacity: 0, 
        y: 80,
        rotationX: 90,
        filter: "blur(10px)"
      },
      { 
        opacity: 1, 
        y: 0,
        rotationX: 0,
        filter: "blur(0px)",
        duration: 1.2,
        stagger: {
          amount: 1.5,
          from: "random"
        },
        ease: "power3.out"
      },
      "-=1.5"
    );

    // 3. Subtitle fade in
    masterTL.fromTo(subtitleRef.current,
      { 
        opacity: 0, 
        y: 40,
        scale: 0.9
      },
      { 
        opacity: 1, 
        y: 0,
        scale: 1, 
        duration: 1, 
        ease: "power2.out" 
      },
      "-=0.8"
    );

    // 4. Features list animation
    masterTL.fromTo('.feature-item',
      { 
        opacity: 0,
        x: -60,
        skewX: 10
      },
      {
        opacity: 1,
        x: 0,
        skewX: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out"
      },
      "-=0.6"
    );

    // 5. CTA button with 3D flip effect
    masterTL.fromTo(ctaRef.current,
      { 
        opacity: 0, 
        scale: 0.5,
        rotationY: 180,
        transformOrigin: "center center"
      },
      { 
        opacity: 1, 
        scale: 1,
        rotationY: 0, 
        duration: 1.2, 
        ease: "back.out(2)" 
      },
      "-=0.4"
    );

    // 6. Resume card entrance - slides in from right with perspective
    masterTL.fromTo(cardRef.current,
      { 
        opacity: 0,
        x: 400,
        rotationY: 60,
        rotationZ: -5,
        scale: 0.7,
        transformPerspective: 1000
      },
      {
        opacity: 1,
        x: 0,
        rotationY: 0,
        rotationZ: 0,
        scale: 1,
        duration: 1.8,
        ease: "power3.out",
        clearProps: "all"
      },
      "-=0.8"
    );

    // 7. Templates section animation
    masterTL.fromTo(templatesRef.current,
      {
        opacity: 0,
        y: 80,
        scale: 0.9
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        ease: "power2.out"
      },
      "-=0.5"
    );

    // 8. Template cards staggered animation
    masterTL.fromTo(templateCardsRef.current,
      {
        opacity: 0,
        y: 60,
        rotationY: 20,
        scale: 0.8
      },
      {
        opacity: 1,
        y: 0,
        rotationY: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "back.out(1.5)"
      },
      "-=0.3"
    );

    // === CONTINUOUS ANIMATIONS ===
    
    // Moon floating animation
    gsap.to(moonRef.current, {
      y: "+=15",
      rotation: "+=3",
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // Title shimmer effect
    gsap.to('.char', {
      keyframes: {
        "0%": { color: "#ffffff" },
        "50%": { color: "#94a3b8" },
        "100%": { color: "#ffffff" }
      },
      duration: 4,
      stagger: {
        amount: 6,
        repeat: -1
      },
      ease: "none"
    });

    // Template cards hover animations
    templateCardsRef.current.forEach((card, index) => {
      if (card) {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            y: -8,
            rotationY: 5,
            scale: 1.05,
            duration: 0.3,
            ease: "power2.out"
          });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            y: 0,
            rotationY: 0,
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
          });
        });
      }
    });

    // === PARTICLE SYSTEM ===
    const createParticles = () => {
      const container = document.querySelector('.particles-container');
      if (!container) return;

      particlesRef.current = [];

      for (let i = 0; i < 25; i++) {
        const particle = document.createElement('div');
        const isGray = Math.random() > 0.7;
        
        particle.className = `absolute rounded-full ${isGray ? 'bg-gray-400/30' : 'bg-gray-300/20'}`;
        
        const size = Math.random() * 3 + 1;
        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * window.innerHeight;
        
        gsap.set(particle, {
          width: size,
          height: size,
          x: startX,
          y: startY,
          opacity: Math.random() * 0.4 + 0.1
        });

        // Complex floating pattern
        gsap.to(particle, {
          x: startX + (Math.random() - 0.5) * 200,
          y: startY - 150 - Math.random() * 100,
          opacity: Math.random() * 0.3,
          rotation: 360,
          duration: Math.random() * 15 + 15,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: Math.random() * 5
        });

        container.appendChild(particle);
        particlesRef.current.push(particle);
      }
    };

    createParticles();

    // === DRAGGABLE CARD SETUP ===
    if (cardRef.current) {
      Draggable.create(cardRef.current, {
        type: "x,y",
        bounds: window,
        edgeResistance: 0.75,
        inertia: true,
        onClick: function() {
          // Click animation
          gsap.to(this.target, {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1
          });
        },
        onPress: function() {
          // Lift up effect
          gsap.to(this.target, { 
            scale: 1.08,
            z: 50,
            boxShadow: "0 35px 60px -15px rgba(0, 0, 0, 0.6)",
            duration: 0.3,
            ease: "power2.out"
          });
        },
        onRelease: function() {
          // Return to normal
          gsap.to(this.target, { 
            scale: 1,
            z: 0,
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
            duration: 0.4,
            ease: "power2.out"
          });
        },
        onDrag: function() {
          // Tilt effect while dragging
          gsap.to(this.target, {
            rotationZ: this.deltaX * 0.15,
            rotationY: this.deltaX * 0.1,
            duration: 0.1
          });
        }
      });
    }

    // === MOUSE PARALLAX EFFECT ===
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      
      // Calculate movement values (subtle)
      const moveX = (clientX - centerX) * 0.02;
      const moveY = (clientY - centerY) * 0.02;

      // Moon parallax
      gsap.to(moonRef.current, {
        x: moveX,
        y: moveY,
        duration: 2,
        ease: "power2.out"
      });

      // Card parallax (opposite for depth)
      gsap.to(cardRef.current, {
        x: -moveX * 0.5,
        y: -moveY * 0.5,
        duration: 2,
        ease: "power2.out"
      });

      // Title subtle parallax
      gsap.to(titleRef.current, {
        x: moveX * 0.1,
        duration: 2,
        ease: "power2.out"
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Cleanup function
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      // Kill all GSAP animations
      gsap.killTweensOf('*');
    };
  }, []);

  // === NAVIGATION HANDLER ===
  const handleGetStarted = () => {
    const exitTL = gsap.timeline();
    
    // Button ripple effect
    exitTL.to(ctaRef.current, {
      scale: 1.5,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out"
    })
    // Shrink and fade other elements
    .to([titleRef.current, subtitleRef.current, featuresRef.current], {
      opacity: 0,
      scale: 0.8,
      y: -50,
      duration: 0.5,
      stagger: 0.1
    }, "-=0.3")
    // Card exit animation
    .to(cardRef.current, {
      opacity: 0,
      x: 300,
      rotationY: -60,
      scale: 0.5,
      duration: 0.7,
      ease: "power2.in"
    }, "-=0.2")
    // Templates exit
    .to([templatesRef.current, ...templateCardsRef.current], {
      opacity: 0,
      y: 50,
      duration: 0.5
    }, "-=0.3")
    // Final fade out
    .to(heroRef.current, {
      opacity: 0,
      duration: 0.3,
      onComplete: () => navigate('/dashboard')
    });
  };

  // Feature list data
  const features = [
    "Intelligent LaTeX templates that adapt to your content",
    "Professional PDF export with perfect formatting",
    "Real-time preview as you type and edit",
    "Multiple professional themes and layouts",
    "Optimized for all devices and screen sizes"
  ];

  return (
    <div 
      ref={heroRef}
      className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden relative"
    >
      {/* === BACKGROUND ELEMENTS === */}
      
      {/* Animated particles container */}
      <div className="particles-container absolute inset-0 pointer-events-none"></div>
      
      {/* Gradient orbs for depth */}
      <div 
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-gray-600/10 rounded-full blur-3xl animate-pulse"
        style={{animationDuration: '8s'}}
      ></div>
      <div 
        className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-gray-500/10 rounded-full blur-3xl animate-pulse"
        style={{animationDuration: '12s'}}
      ></div>

      {/* === HALF MOON === */}
      <div
        ref={moonRef}
        className="absolute top-6 right-6 w-28 h-28 z-10"
        style={{
          background: 'linear-gradient(135deg, #e5e7eb 0%, #9ca3af 100%)',
          borderRadius: '50%',
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
          mask: 'radial-gradient(circle at 70% 50%, transparent 50%, black 51%)',
          boxShadow: `
            0 0 60px rgba(156, 163, 175, 0.4),
            inset 5px 5px 10px rgba(255, 255, 255, 0.6),
            inset -5px -5px 10px rgba(0, 0, 0, 0.2)
          `,
          filter: 'drop-shadow(0 0 20px rgba(255, 255, 255, 0.1))'
        }}
      />

      {/* === NAVIGATION === */}
      <nav className="px-6 py-4 relative z-20">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-300 tracking-tight">
            ResumeCraft
          </h1>
        </div>
      </nav>

      {/* === MAIN HERO SECTION === */}
      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="flex flex-col lg:flex-row items-start justify-between min-h-[80vh]">
          
          {/* === LEFT CONTENT COLUMN === */}
          <div className="flex-1 max-w-2xl">
            {/* Main Title */}
            <h1 
              ref={titleRef}
              className="text-5xl sm:text-6xl md:text-7xl font-bold mb-8 text-white leading-tight tracking-tight"
            >
              Build Your Professional Resume
            </h1>
            
            {/* Subtitle */}
            <p 
              ref={subtitleRef}
              className="text-xl text-gray-300 mb-12 leading-relaxed max-w-3xl"
            >
              Create stunning, ATS-optimized resumes that land interviews. 
              Our intelligent system handles complex formatting while you focus on telling your professional story.
            </p>

            {/* === FEATURES LIST === */}
            <div 
              ref={featuresRef}
              className="space-y-4 mb-16"
            >
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="feature-item flex items-start space-x-4 text-gray-300 hover:text-white transition-all duration-300 group cursor-default"
                >
                  {/* Animated dot */}
                  <div className="flex-shrink-0 w-3 h-3 bg-gray-500 rounded-full mt-2 group-hover:bg-white group-hover:scale-150 transition-all duration-300"></div>
                  <span className="text-lg leading-relaxed group-hover:translate-x-2 transition-transform duration-300">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* === CTA BUTTON === */}
            <button
              ref={ctaRef}
              onClick={handleGetStarted}
              className="group relative bg-gray-700 hover:bg-gray-600 border border-gray-600 text-white font-semibold py-5 px-16 rounded-xl text-lg overflow-hidden transform transition-all duration-500 hover:scale-105 shadow-2xl"
            >
              <span className="relative z-10 tracking-wide">Start Building Now</span>
              
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-gray-600 to-gray-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
            </button>
          </div>

          {/* === RIGHT COLUMN - RESUME CARD & TEMPLATES === */}
          <div className="flex-1 flex flex-col items-center lg:items-end mt-12 lg:mt-0 lg:pl-12 space-y-8">
            {/* Main Resume Card */}
            <div
              ref={cardRef}
              className="relative w-80 h-96 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 shadow-2xl cursor-grab active:cursor-grabbing transform-gpu overflow-hidden"
              style={{
                boxShadow: `
                  0 25px 50px -12px rgba(0, 0, 0, 0.5),
                  inset 0 1px 0 rgba(255, 255, 255, 0.1),
                  0 0 0 1px rgba(255, 255, 255, 0.05)
                `,
                backdropFilter: 'blur(10px)'
              }}
            >
              {/* Card top accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gray-500 to-gray-400"></div>
              
              {/* RESUME Text - Center Top */}
              <div className="absolute top-4 left-0 right-0 text-center">
                <span className="text-lg font-bold text-white tracking-wider">RESUME</span>
              </div>

              <div className="p-6 h-full flex flex-col pt-16">
                {/* Profile Header - Simplified */}
                <div className="flex items-center space-x-4 mb-8">
                  <div className="w-14 h-14 bg-gradient-to-br from-gray-600 to-gray-500 rounded-full flex items-center justify-center shadow-lg border border-gray-500">
                    <span className="text-white font-bold text-sm">AB</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-white text-base leading-tight">Ayush</h3>
                    <p className="text-gray-400 text-xs leading-tight">Senior Developer</p>
                  </div>
                </div>

                {/* Content Sections - Minimal */}
                <div className="space-y-6 flex-1">
                  {/* Experience Section */}
                  <div>
                    <h4 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Experience</h4>
                    <div className="space-y-2">
                      <div className="h-1 bg-gray-700 rounded-full w-full"></div>
                      <div className="h-1 bg-gray-700 rounded-full w-3/4"></div>
                    </div>
                  </div>

                  {/* Skills Section */}
                  <div>
                    <h4 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Skills</h4>
                    <div className="flex flex-wrap gap-1">
                      {['React', 'Node', 'TypeScript'].map((skill) => (
                        <div 
                          key={skill} 
                          className="px-2 py-1 bg-gray-700/50 rounded text-gray-300 text-xs border border-gray-600"
                        >
                          {skill}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Education Section */}
                  <div>
                    <h4 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Education</h4>
                    <div className="h-1 bg-gray-700 rounded-full w-2/3"></div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="pt-4 border-t border-gray-700/50 mt-4">
                  <p className="text-gray-500 text-sm text-center italic">
                    Drag  ↆ
                  </p>
                </div>
              </div>

              {/* Subtle glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-gray-600 to-gray-400 rounded-2xl opacity-0 group-hover:opacity-10 blur transition duration-500 pointer-events-none"></div>
            </div>

            {/* === TEMPLATES GRID SECTION === */}
            <div 
              ref={templatesRef}
              className="w-full max-w-md"
            >
              <h3 className="text-2xl font-bold text-white mb-6 text-center lg:text-right">
                Professional Templates
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                {templateImages.map((template, index) => (
                  <div
                    key={template.id}
                    ref={el => templateCardsRef.current[index] = el}
                    className="group relative bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700/50 overflow-hidden hover:border-gray-400/50 transition-all duration-300 cursor-pointer"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Template Preview */}
                    <div className="aspect-[3/4] relative bg-gradient-to-br from-gray-700 to-gray-800 overflow-hidden">
                      {/* Fallback gradient background */}
                      <div className="absolute inset-0 bg-gradient-to-br from-gray-600 via-gray-700 to-gray-800 flex items-center justify-center">
                        <div className="text-center text-white">
                          <div className="text-lg font-bold mb-1">{template.name}</div>
                          <div className="text-xs text-gray-300">{template.category}</div>
                        </div>
                      </div>
                      
                      {/* Template Image */}
                      <img 
                        src={template.image}
                        alt={`${template.name} Template`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                      
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300"></div>
                      
                      {/* Template Name */}
                      <div className="absolute bottom-2 left-2 right-2">
                        <div className="bg-black/60 backdrop-blur-sm rounded-lg px-2 py-1 border border-white/20">
                          <span className="text-white text-xs font-semibold">{template.name}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* View All Templates Link */}
              <div className="text-center lg:text-right mt-4">
                <button 
                  onClick={handleGetStarted}
                  className="text-gray-400 hover:text-white text-sm font-medium transition-colors duration-300 hover:underline"
                >
                  View All Templates →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === FLOATING CTA === */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-20">
        <button 
          onClick={handleGetStarted}
          className="bg-gray-800/80 backdrop-blur-lg border border-gray-700 text-white px-8 py-4 rounded-full hover:bg-gray-700/80 transition-all duration-300 shadow-2xl hover:scale-105"
        >
          <span className="flex items-center space-x-2">
            <span></span>
            <span className="font-semibold">Create Your Resume - 2 Minutes</span>
          </span>
        </button>
      </div>
    </div>
  );
};

export default LandingPage;