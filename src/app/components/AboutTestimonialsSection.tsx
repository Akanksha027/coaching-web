"use client";
import React from 'react';
import { Quote } from 'lucide-react';

// TODO: Replace with actual API types when backend is integrated
interface Testimonial {
  id: string;
  content: string;
  author: string;
  location: string;
  course: string;
}

const AboutTestimonialsSection: React.FC = () => {
  // TODO: Replace this static data with API call to backend
  // Example: const { testimonials, loading, error } = useTestimonials();
  const testimonials: Testimonial[] = [
    {
      id: '1',
      content: "I found DTP's GMAT program after a friend said it brought his score up 100 points. After going through the program myself, I increased my score by 150 points! This course works!",
      author: "Tom Fanikos",
      location: "Boston, MA",
      course: "GMAT"
    },
    {
      id: '2',
      content: "Your EA course helped me get into the University of Oxford - and with a scholarship!",
      author: "Owen, H.",
      location: "USA",
      course: "EA"
    },
    {
      id: '3',
      content: "With DTP's GRE prep course, I was able to increase my math score in just two weeks while working full time.",
      author: "Marshae Scott",
      location: "St. Petersburg, FL",
      course: "GRE"
    }
  ];

  const handleReadMore = () => {
    // TODO: Navigate to about page or open detailed information
    console.log('Read more about us clicked');
  };

  // TODO: Add loading and error states when integrating with backend
  // if (loading) return <LoadingSpinner />;
  // if (error) return <ErrorMessage error={error} />;

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* About Us Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left Content */}
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-4">
                GET TO KNOW US
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 leading-tight">
                We were the first in Online Test Prep
              </h2>
            </div>
            
            <div className="space-y-4">
              <p className="text-lg text-gray-600 italic">
                And more than a decade later, we're still the best.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We've helped tens of thousands of students from all over the world get the score they 
                needed to get into the school they wanted, and we'll help you do the same.
              </p>
            </div>

            <button
              onClick={handleReadMore}
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-md font-semibold transition-colors duration-200 uppercase tracking-wide"
            >
              READ MORE ABOUT US HERE
            </button>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className=" rounded-lg overflow-hidden shadow-2xl">
              {/* TODO: Replace with actual image */}
              <img 
                src="/img2.jpg" // TODO: Replace with your actual image path
                alt="Student studying online test prep on laptop"
                className="w-full h-auto object-cover"
                
              />
              {/* Blue overlay to match the original design */}
              <div className="absolute "></div>
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow duration-200">
              {/* Quote Icon */}
              <div className="mb-6">
                <Quote className="w-12 h-12 text-teal-500" />
              </div>

              {/* Testimonial Content */}
              <blockquote className="text-gray-700 italic leading-relaxed mb-6 text-lg">
                "{testimonial.content}"
              </blockquote>

              {/* Author Info */}
              <div className="border-t border-gray-200 pt-4">
                <p className="font-semibold text-teal-600">
                  - {testimonial.author}, {testimonial.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutTestimonialsSection;