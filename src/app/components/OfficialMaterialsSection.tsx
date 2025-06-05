"use client";
import React from 'react';
import { BookOpen, Target } from 'lucide-react';

// TODO: Replace with actual API types when backend is integrated
interface MaterialResource {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  icon: React.ReactNode;
}

const OfficialMaterialsSection: React.FC = () => {
  // TODO: Replace this static data with API call to backend
  // Example: const { materials, loading, error } = useMaterials();
  const materials: MaterialResource[] = [
    {
      id: '1',
      title: 'ALL 15 OFFICIAL',
      subtitle: 'JEE MAIN PRACTICE EXAMS',
      description: 'To be prepared for the official test, you need to prep with official practice exams. Only EMPOWER provides all 15 official practice exams for its students.',
      imageSrc: '/books1.jpg', // TODO: Replace with actual JEE practice books image
      imageAlt: 'JEE Main Official Practice Books',
      icon: <BookOpen className="w-8 h-8 text-blue-600" />
    },
    {
      id: '2',
      title: 'THE NEET OFFICIAL GUIDE',
      subtitle: '',
      description: 'Similarly, only real practice questions have the same nuances you\'ll see on Test Day. Only EMPOWER is built on review from questions in the Official Guide to the NEET.',
      imageSrc: '/books2.jpg', // TODO: Replace with actual NEET official guide image
      imageAlt: 'NEET Official Guide Book',
      icon: <Target className="w-8 h-8 text-purple-600" />
    }
  ];

  // TODO: Add loading and error states when integrating with backend
  // if (loading) return <LoadingSpinner />;
  // if (error) return <ErrorMessage error={error} />;

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Built On <span className="font-black">Official JEE & NEET</span> Material
          </h2>
          <h3 className="text-3xl lg:text-4xl font-bold text-gray-700 mb-6">
            Powerful JEE & NEET Prep <span className="font-black">Requires Real Resources</span>
          </h3>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            To succeed on the official tests, you need real questions, and real practice tests. 
            Settling for anything less could impact your score.
          </p>
        </div>

        {/* Materials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {materials.map((material, index) => (
            <div 
              key={material.id}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8`}
            >
              {/* Content Side */}
              <div className="flex-1 text-center lg:text-left space-y-6">
                {/* Icon */}
                <div className="flex justify-center lg:justify-start">
                  {material.icon}
                </div>

                {/* Title */}
                <div>
                  <h4 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-2 leading-tight">
                    {material.title}
                  </h4>
                  {material.subtitle && (
                    <h5 className="text-xl lg:text-2xl font-bold text-gray-700">
                      {material.subtitle}
                    </h5>
                  )}
                </div>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed text-base lg:text-lg">
                  {material.description}
                </p>
              </div>

              {/* Image Side */}
              <div className="flex-1 max-w-md">
                <div className="relative">
                  {/* TODO: Replace with actual images */}
                  <img
                    src={material.imageSrc}
                    alt={material.imageAlt}
                    className="w-full h-auto object-cover rounded-lg shadow-2xl"
                    onError={(e) => {
                      // Fallback placeholder if image doesn't load
                      const target = e.target as HTMLImageElement;
                      target.src = `data:image/svg+xml,${encodeURIComponent(`
                        <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
                          <rect width="100%" height="100%" fill="#f3f4f6"/>
                          <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#6b7280" font-family="Arial, sans-serif" font-size="16">
                            ${material.imageAlt}
                          </text>
                        </svg>
                      `)}`;
                    }}
                  />
                  
                  {/* Decorative overlay for visual appeal */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-lg"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section (Optional) */}
        <div className="text-center mt-16">
          <div className="bg-gray-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <h4 className="text-2xl font-bold text-gray-800 mb-4">
              Ready to Start Your JEE & NEET Preparation?
            </h4>
            <p className="text-gray-600 mb-6">
              Get access to all official materials and practice tests to maximize your score.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-200 shadow-lg">
              View Our Courses
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfficialMaterialsSection;