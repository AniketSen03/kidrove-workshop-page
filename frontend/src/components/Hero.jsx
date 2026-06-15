import React from 'react';

const Hero = () => {
  const scrollToForm = () => {
    const formSection = document.getElementById('registration');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-purple-600 via-purple-500 to-indigo-600 text-white overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      
      <div className="container-custom relative py-20 md:py-28">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="inline-block px-4 py-1 bg-white/20 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm">
            🚀 Limited Seats Available
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
            AI & Robotics
            <span className="block text-yellow-300">Summer Workshop</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 text-purple-100 max-w-2xl mx-auto">
            Empower your child with future-ready skills! Learn artificial intelligence and robotics in an interactive, project-based online workshop.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={scrollToForm} className="btn-primary text-lg px-10 py-4">
              Enroll Now 🎯
            </button>
            <button className="bg-white/20 backdrop-blur-sm text-white font-semibold py-4 px-8 rounded-lg hover:bg-white/30 transition-all duration-300">
              Watch Intro Video ▶
            </button>
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-yellow-300">✓</span> Live Online Classes
            </div>
            <div className="flex items-center gap-2">
              <span className="text-yellow-300">✓</span> Certificate Included
            </div>
            <div className="flex items-center gap-2">
              <span className="text-yellow-300">✓</span> 1-on-1 Mentorship
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 110C120 100 240 80 360 75C480 70 600 80 720 85C840 90 960 90 1080 85C1200 80 1320 70 1380 65L1440 60V0H1380C1320 0 1200 0 1080 0C960 0 840 0 720 0C600 0 480 0 360 0C240 0 120 0 60 0H0V120Z" fill="#f9fafb"/>
        </svg>
      </div>
    </section>
  );
};

export default Hero;