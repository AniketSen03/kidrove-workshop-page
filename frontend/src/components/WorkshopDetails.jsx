import React from 'react';

const WorkshopDetails = () => {
  const details = [
    { icon: "👥", label: "Age Group", value: "8–14 Years", color: "from-pink-500 to-rose-500" },
    { icon: "⏰", label: "Duration", value: "4 Weeks", color: "from-blue-500 to-cyan-500" },
    { icon: "💻", label: "Mode", value: "Online", color: "from-green-500 to-emerald-500" },
    { icon: "💰", label: "Fee", value: "₹2,999", color: "from-orange-500 to-amber-500" },
    { icon: "📅", label: "Start Date", value: "15 July 2026", color: "from-purple-500 to-indigo-500" },
  ];

  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="container-custom">
        <h2 className="section-title">Workshop Details</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {details.map((detail, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`text-5xl mb-4 bg-gradient-to-br ${detail.color} inline-block p-4 rounded-full bg-opacity-10`}>
                {detail.icon}
              </div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                {detail.label}
              </h3>
              <p className="text-xl font-bold text-gray-800">{detail.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkshopDetails;