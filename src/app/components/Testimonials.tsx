"use client";
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  photo: string;
  greScore: number;
  verbalScore: number;
  quantScore: number;
  quote: string;
  category: string;
  achievement: string;
}

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Sarah S. Math 165, Verbal 164",
      photo: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
      greScore: 329,
      verbalScore: 164,
      quantScore: 165,
      quote: "Magoosh taught me all the math concepts that I had forgotten. I could not have done it without them. The explanations are all super relevant to the test, and the practice problems are so helpful! Amazing!",
      category: "Prep with only top-quality materials",
      achievement: "Top Score Achievement"
    },
    {
      id: 2,
      name: "Ryan S. Math 165, Verbal 163",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      greScore: 328,
      verbalScore: 163,
      quantScore: 165,
      quote: "Magoosh served as the facilitator and organizer of my studying. The video explanations for each question were an amazing resource, allowing no question to be left behind. Everything you need to study quickly and more less than 'hands on'.",
      category: "Follow targeted study schedules",
      achievement: "Excellent Progress"
    },
    {
      id: 3,
      name: "David L. Math 168, Verbal 159",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      greScore: 327,
      verbalScore: 159,
      quantScore: 168,
      quote: "The practice problems and video explanations were excellent. Very helpful and clarify how I learned from them because on the actual test I knew that method and could easily follow. The video lessons and explanations were excellent. They got to the chase and really just told me what I needed to know to do well.",
      category: "Gain real test experience",
      achievement: "Significant Improvement"
    },
    {
      id: 4,
      name: "Jillian T. Math 170, Verbal 166",
      photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
      greScore: 336,
      verbalScore: 166,
      quantScore: 170,
      quote: "I was able to track all my progress and see if I missed a specific type of GRE prep. The question breakdowns were incredibly addictive and the dashboard analyzed my weak spot exceedingly. The quick turnaround time is most important was very appreciated.",
      category: "See yourself progress",
      achievement: "Outstanding Results"
    },
    {
      id: 5,
      name: "Michael Chen, Verbal 162",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      greScore: 325,
      verbalScore: 162,
      quantScore: 163,
      quote: "The adaptive practice helped me focus on my weak areas. Magoosh's explanations made complex concepts simple to understand.",
      category: "Targeted improvement",
      achievement: "Score Boost"
    }
  ];

  const categories = [
    {
      title: "Prep with only top-quality materials",
      subtitle: "We're here to help you improve as fast as possible. With Magoosh, you'll study to effectively with the most updated, tried-and-tested materials. Our pool of questions is exactly what you need to see on test day, and we cover every unit with great questions, so make every question count!",
      detail: "You can also take notes anywhere, feel like yourself, and go at a pace that you appreciate so anything you need to have studying success.",
      mockup: "/api/placeholder/400/300"
    },
    {
      title: "Follow targeted study schedules",
      subtitle: "We make it easy for you to figure out where to start studying and what to study each until test day. Our 15 carefully crafted study schedules accommodate varying study time and ability, so you'll always know the best way to study.",
      mockup: "/api/placeholder/400/300"
    },
    {
      title: "Gain real test experience",
      subtitle: "Your practice experience will be as close to the real exam as possible. We replicate the same experience you'll see on the computer-adaptive technology that simulates the official GRE.",
      detail: "Create personalized practice problems to take on the go, test yourself and difficulty levels, track your progress or anything that our detailed that explanation, or watch the video lectures that follow along and enjoy success!",
      mockup: "/api/placeholder/400/300"
    },
    {
      title: "See yourself progress",
      subtitle: "We help you keep track of your progress with an intuitive dashboard that estimates your score, compares your pace with other students, and tracks your learning.",
      detail: "Our smart review system allows you to review your performance based on time, difficulty, subject, or according to your weak categories, so you'll know exactly what to focus on next.",
      mockup: "/api/placeholder/400/300"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex(prev => prev === 0 ? testimonials.length - 1 : prev - 1);
  };

  const goToNext = () => {
    setCurrentIndex(prev => prev === testimonials.length - 1 ? 0 : prev + 1);
  };

  const currentTestimonial = testimonials[currentIndex];
  const currentCategory = categories.find(cat => 
    cat.title.toLowerCase().includes(currentTestimonial.category.toLowerCase().split(' ')[0])
  ) || categories[0];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 bg-white">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-700 mb-4">
          What students love most about Us
        </h2>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Left Side - Category Info */}
        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {currentCategory.title}
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              {currentCategory.subtitle}
            </p>
            {currentCategory.detail && (
              <p className="text-gray-600 leading-relaxed">
                {currentCategory.detail}
              </p>
            )}
          </div>

          {/* Testimonial Card */}
          <div className="bg-gray-50 rounded-2xl p-6 relative">
            <div className="absolute top-4 left-4">
              <Quote className="w-8 h-8 text-blue-500 opacity-20" />
            </div>
            
            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-200 flex-shrink-0">
                <img
                  src={currentTestimonial.photo}
                  alt={currentTestimonial.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <h4 className="font-semibold text-gray-900 text-sm">
                  {currentTestimonial.name}
                </h4>
              </div>
            </div>

            <blockquote className="text-gray-700 italic leading-relaxed pl-4 border-l-4 border-blue-500">
              "{currentTestimonial.quote}"
            </blockquote>

            {/* Score Display */}
            <div className="mt-4 p-3 bg-white rounded-lg">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Total GRE Score:</span>
                <span className="font-bold text-2xl text-green-600">
                  {currentTestimonial.greScore}
                </span>
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-500">
                <span>Verbal: {currentTestimonial.verbalScore}</span>
                <span>Quant: {currentTestimonial.quantScore}</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={goToPrevious}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentIndex
                      ? 'bg-blue-600 w-8'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Right Side - Mockup/Visual */}
        <div className="lg:pl-8">
          <div className="bg-gray-100 rounded-2xl p-8 h-96 flex items-center justify-center">
            {/* Mockup Content Based on Category */}
            {currentCategory.title.includes('materials') && (
              <div className="w-full max-w-sm">
                <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
                  <div className="h-2 bg-gray-200 rounded mb-2"></div>
                  <div className="h-2 bg-blue-500 rounded w-3/4 mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-1 bg-gray-200 rounded"></div>
                    <div className="h-1 bg-gray-200 rounded w-5/6"></div>
                    <div className="h-1 bg-gray-200 rounded w-4/6"></div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    High Quality Materials
                  </div>
                </div>
              </div>
            )}

            {currentCategory.title.includes('schedules') && (
              <div className="w-full max-w-sm">
                <div className="bg-white rounded-lg shadow-sm p-4">
                  <h4 className="font-semibold text-sm mb-3">GRE Study Schedule and Plans</h4>
                  <div className="space-y-2">
                    {['Week 1: Foundation', 'Week 2: Practice', 'Week 3: Review', 'Week 4: Test Prep'].map((week, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span className="text-xs text-gray-600">{week}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentCategory.title.includes('experience') && (
              <div className="w-full max-w-sm">
                <div className="bg-white rounded-lg shadow-sm p-4">
                  <div className="bg-purple-600 text-white p-3 rounded-lg mb-4">
                    <div className="text-sm font-semibold">Practice Test</div>
                    <div className="text-xs opacity-90">Question 15 of 40</div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-gray-200 rounded"></div>
                    <div className="h-2 bg-gray-200 rounded w-4/5"></div>
                    <div className="h-2 bg-gray-200 rounded w-3/5"></div>
                  </div>
                  <div className="mt-4 text-center">
                    <div className="inline-block bg-green-500 text-white px-3 py-1 rounded text-xs">
                      View Explanation
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentCategory.title.includes('progress') && (
              <div className="w-full max-w-sm">
                <div className="bg-white rounded-lg shadow-sm p-4">
                  <h4 className="font-semibold text-sm mb-3">Dashboard</h4>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="bg-green-100 p-2 rounded text-center">
                      <div className="text-lg font-bold text-green-600">85%</div>
                      <div className="text-xs text-gray-600">Accuracy</div>
                    </div>
                    <div className="bg-blue-100 p-2 rounded text-center">
                      <div className="text-lg font-bold text-blue-600">24</div>
                      <div className="text-xs text-gray-600">Days Left</div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full w-3/4"></div>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">Progress: 75% Complete</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;