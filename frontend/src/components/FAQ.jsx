import React, { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What prior knowledge does my child need?",
      answer: "No prior coding or robotics experience is required! This workshop is designed for beginners. We start from the basics and gradually build up to advanced concepts. Your child just needs basic computer skills and enthusiasm to learn."
    },
    {
      question: "What equipment/software is required?",
      answer: "A computer/laptop with 4GB+ RAM and stable internet connection. All software used is free and web-based (Python, Google Colab, etc.). We provide installation guides and technical support before the workshop begins."
    },
    {
      question: "Will there be any physical kit provided?",
      answer: "This is an online workshop focused on software-based AI and robotics simulation. However, we provide guidance on affordable robotics kits ($30-50) that students can purchase optionally for hands-on practice."
    },
    {
      question: "What is the class schedule?",
      answer: "Classes are held twice weekly (Tuesday & Thursday) from 5:00 PM - 6:30 PM IST. Each session includes 60 minutes of instruction + 30 minutes of hands-on project work with live instructor support."
    },
    {
      question: "Is there a money-back guarantee?",
      answer: "Yes! We offer a 7-day money-back guarantee. If you're not satisfied within the first week, we'll provide a full refund, no questions asked."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="container-custom">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="mb-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
              >
                <span className="font-semibold text-gray-800 text-lg">{faq.question}</span>
                <span className="text-purple-600 text-2xl transform transition-transform duration-300">
                  {openIndex === index ? '−' : '+'}
                </span>
              </button>
              <div
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 pb-4' : 'max-h-0'
                }`}
              >
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-10">
          <p className="text-gray-600">Still have questions? </p>
          <button className="text-purple-600 font-semibold hover:text-purple-700 mt-2 inline-flex items-center gap-2">
            Contact our support team
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;