"use client";
import React from 'react';
import { Star, Users, Clock, Target, BookOpen, Video } from 'lucide-react';

// TODO: Replace with actual API types when backend is integrated
interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string[];
  originalPrice: number;
  discountedPrice: number;
  savings: number;
  paymentPlan: string;
  features: string[];
  isPopular?: boolean;
  badge?: string;
  icon: React.ReactNode;
}

const GREPrepPage: React.FC = () => {
  // TODO: Replace this static data with API call to backend
  // Example: const { courses, loading, error } = useCourses();
  const courses: Course[] = [
    {
      id: '1',
      title: 'GRE 162+',
      subtitle: 'Target 162+ score with structured prep',
      description: [
        '34 hours of live instruction',
        'Score a 162+ guaranteed or your money back'
      ],
      originalPrice: 2199,
      discountedPrice: 999,
      savings: 1200,
      paymentPlan: 'As low as $100 a month for 11 months',
      features: ['Live Classes', 'Money Back Guarantee', 'Expert Instruction'],
      isPopular: true,
      badge: 'Most Popular',
      icon: <Star className="w-6 h-6 text-yellow-500" />
    },
    {
      id: '2',
      title: 'GRE 165+ Tutoring',
      subtitle: 'Elite tutoring for top GRE results',
      description: [
        '32 hours of 1:1 tutoring',
        'Score a 165+ guaranteed or your money back'
      ],
      originalPrice: 1999,
      discountedPrice: 1559,
      savings: 440,
      paymentPlan: 'As low as $150 a month for 11 months',
      features: ['1:1 Tutoring', 'Score Guarantee', 'Personalized Plan'],
      icon: <Users className="w-6 h-6 text-blue-500" />
    },
    {
      id: '3',
      title: 'GRE 10 Points+',
      subtitle: 'A structured plan to add 10 points to your score in 3 months',
      description: [
        'Improve your score by 10 points, or your money back'
      ],
      originalPrice: 1299,
      discountedPrice: 899,
      savings: 400,
      paymentPlan: 'As low as $90 a month for 11 months',
      features: ['10+ Point Guarantee', '3 Month Program', 'Structured Learning'],
      icon: <Target className="w-6 h-6 text-green-500" />
    },
    {
      id: '4',
      title: 'Self-Paced',
      subtitle: 'Flexible prep designed to boost your score',
      description: [
        'On-demand access to drills and video-based lessons'
      ],
      originalPrice: 699,
      discountedPrice: 399,
      savings: 300,
      paymentPlan: 'One-time payment',
      features: ['Self-Paced Learning', 'Video Lessons', 'Practice Drills'],
      icon: <BookOpen className="w-6 h-6 text-purple-500" />
    },
    {
      id: '5',
      title: 'Fundamentals',
      subtitle: 'Focused prep with essential strategies and content to boost your score',
      description: [
        '26 hours of expert-led live instruction'
      ],
      originalPrice: 1299,
      discountedPrice: 1099,
      savings: 200,
      paymentPlan: 'As low as $110 a month for 11 months',
      features: ['Live Instruction', 'Essential Strategies', 'Foundation Building'],
      icon: <Video className="w-6 h-6 text-indigo-500" />
    }
  ];

  // TODO: Add loading and error states when integrating with backend
  // if (loading) return <LoadingSpinner />;
  // if (error) return <ErrorMessage error={error} />;

  const handleViewOptions = () => {
    // TODO: Implement navigation or modal for viewing all options
    console.log('View options clicked');
  };

  const handleLearnMore = (courseId: string) => {
    // TODO: Navigate to course detail page or open modal
    console.log(`Learn more about course: ${courseId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section 
        className="relative bg-cover bg-center bg-no-repeat text-white py-20 px-4 min-h-[500px] flex items-center"
        style={{
          backgroundImage: "url('/main.jpg')" // TODO: Replace with your actual hero background image
        }}
      >
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black opacity-50"></div>
        
        <div className="relative max-w-4xl mx-auto text-center z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight drop-shadow-lg">
            Get the GRE Score You Need<br />
            for the Future You Want
          </h1>
          <button 
            onClick={handleViewOptions}
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full text-lg font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            View Options
          </button>
        </div>
      </section>

      {/* Course Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            GRE Prep for Your Best Score
          </h2>
          
          {/* Course Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div
                key={course.id}
                className={`relative bg-white rounded-lg shadow-lg p-6 transition-transform duration-200 hover:scale-105 ${
                  course.isPopular ? 'ring-2 ring-blue-500' : ''
                }`}
              >
                {/* Popular Badge */}
                {course.isPopular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      {course.badge}
                    </span>
                  </div>
                )}

                {/* Course Icon */}
                <div className="flex justify-center mb-4">
                  {course.icon}
                </div>

                {/* Course Title */}
                <h3 className="text-xl font-bold text-center text-gray-800 mb-2">
                  {course.title}
                </h3>

                {/* Course Subtitle */}
                <p className="text-sm text-gray-600 text-center mb-4">
                  {course.subtitle}
                </p>

                {/* Course Description */}
                <div className="mb-6">
                  {course.description.map((desc, index) => (
                    <div key={index} className="flex items-start mb-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-sm text-gray-700">{desc}</p>
                    </div>
                  ))}
                </div>

                {/* Features */}
                <div className="mb-6">
                  {course.features.map((feature, index) => (
                    <div key={index} className="flex items-center mb-1">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Pricing */}
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center mb-2">
                    <span className="text-2xl font-bold text-gray-800">
                      ${course.discountedPrice}
                    </span>
                    <span className="text-lg text-gray-500 line-through ml-2">
                      ${course.originalPrice}
                    </span>
                  </div>
                  <p className="text-sm text-green-600 font-semibold mb-2">
                    Save ${course.savings}
                  </p>
                  <p className="text-xs text-gray-600">
                    {course.paymentPlan}
                  </p>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => handleLearnMore(course.id)}
                  className="w-full border-2 border-teal-500 text-teal-600 hover:bg-teal-500 hover:text-white py-2 px-4 rounded-full font-semibold transition-colors duration-200"
                >
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default GREPrepPage;