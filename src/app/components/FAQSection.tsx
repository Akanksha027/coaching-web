'use client';

import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  isOpen?: boolean;
}

const FAQSection: React.FC = () => {
  const [faqs, setFaqs] = useState<FAQItem[]>([
    {
      id: 1,
      question: "How do I enroll in a course?",
      answer: "You can enroll in any course by clicking the 'Enroll Now' button on the course page. You'll need to create an account first if you haven't already. Once enrolled, you'll have immediate access to all course materials.",
      isOpen: false
    },
    {
      id: 2,
      question: "Can I access courses on multiple devices?",
      answer: "Our platform is designed with full responsiveness in mind, ensuring a seamless and optimized learning experience no matter what device you use. Whether you're accessing courses from a desktop computer, a tablet, or a smartphone.",
      isOpen: true
    },
    {
      id: 3,
      question: "Do you offer certificates after course completion?",
      answer: "Yes, we provide certificates of completion for all our courses. Once you complete all modules and pass the final assessment, your certificate will be automatically generated and available for download in your student dashboard.",
      isOpen: false
    },
    {
      id: 4,
      question: "What kind of support is available if I get stuck?",
      answer: "We offer comprehensive support including 24/7 live chat, email support, community forums, and one-on-one mentoring sessions. Our expert instructors are also available for office hours twice a week to answer any questions you might have.",
      isOpen: false
    }
  ]);

  const toggleFAQ = (id: number) => {
    setFaqs(faqs.map(faq => 
      faq.id === id ? { ...faq, isOpen: !faq.isOpen } : { ...faq, isOpen: false }
    ));
  };

  return (
    <div className="max-w-6xl mx-auto p-8 bg-gray-50 min-500px m-8 rounded-lg">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left side - Header */}
        <div className="lg:w-1/3">
          <h1 className="text-6xl font-bold text-gray-900 mb-6">FAQs</h1>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Explore A Wide Range Of Professional Courses Designed To Help You Grow, Learn, And Succeed.
          </p>
          <button className="bg-gray-900 text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-colors flex items-center gap-2 group">
            Call Now
            <svg 
              className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17l9.2-9.2M17 17V7H7" />
            </svg>
          </button>
        </div>

        {/* Right side - FAQ Items */}
        <div className="lg:w-2/3">
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className={`rounded-3xl border-2 transition-all duration-300 ${
                  faq.isOpen 
                    ? 'bg-teal-200 border-teal-300' 
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <h3 className="text-xl font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0">
                    {faq.isOpen ? (
                      <X className="w-6 h-6 text-gray-700" />
                    ) : (
                      <Plus className="w-6 h-6 text-gray-700" />
                    )}
                  </div>
                </button>
                
                {faq.isOpen && (
                  <div className="px-6 pb-6">
                    <div className="w-full h-px bg-gray-400 mb-4"></div>
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;