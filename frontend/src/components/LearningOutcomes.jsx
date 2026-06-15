import React from 'react';

const LearningOutcomes = () => {
  const outcomes = [
    {
      icon: "🤖",
      title: "Build Real AI Projects",
      description: "Create chatbots, image recognition systems, and smart assistants using Python"
    },
    {
      icon: "🎮",
      title: "Robotics Programming",
      description: "Learn to program virtual robots and understand sensors, motors, and automation"
    },
    {
      icon: "🧠",
      title: "Machine Learning Basics",
      description: "Understand how machines learn from data and make predictions"
    },
    {
      icon: "💡",
      title: "Problem Solving Skills",
      description: "Develop logical thinking and algorithmic approach to real-world problems"
    },
    {
      icon: "🚀",
      title: "Portfolio Development",
      description: "Build 5+ projects to showcase in college applications and competitions"
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container-custom">
        <h2 className="section-title">What Your Child Will Learn</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {outcomes.map((outcome, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-purple-200 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {outcome.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{outcome.title}</h3>
              <p className="text-gray-600 leading-relaxed">{outcome.description}</p>
              <div className="mt-4 flex items-center text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-sm font-semibold">Learn more</span>
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-8 text-center">
          <p className="text-lg text-gray-700">
            🎓 <span className="font-semibold">Bonus:</span> Each student receives a certificate of completion and access to recorded sessions
          </p>
        </div>
      </div>
    </section>
  );
};

export default LearningOutcomes;