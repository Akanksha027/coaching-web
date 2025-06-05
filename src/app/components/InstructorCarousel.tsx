"use client";
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, BookOpen, Users } from 'lucide-react';

interface Instructor {
  id: number;
  name: string;
  title: string;
  image: string;
  courses: number;
  students: number;
  bgColor: string;
}

const InstructorCarousel: React.FC = () => {
  const instructors: Instructor[] = [
    {
      id: 1,
      name: "Esther Howard",
      title: "Senior Instructor",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      courses: 10,
      students: 40,
      bgColor: "bg-orange-500"
    },
    {
      id: 2,
      name: "Devon Lane",
      title: "Instructor",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      courses: 10,
      students: 40,
      bgColor: "bg-green-500"
    },
    {
      id: 3,
      name: "Guy Hawkins",
      title: "Senior Instructor",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
      courses: 10,
      students: 40,
      bgColor: "bg-orange-500"
    },
    {
      id: 4,
      name: "Wade Warren",
      title: "Senior Instructor",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
      courses: 10,
      students: 40,
      bgColor: "bg-orange-500"
    },
    {
      id: 5,
      name: "Sarah Johnson",
      title: "Lead Instructor",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face",
      courses: 15,
      students: 60,
      bgColor: "bg-blue-500"
    },
    {
      id: 6,
      name: "Michael Chen",
      title: "Senior Instructor",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      courses: 12,
      students: 50,
      bgColor: "bg-purple-500"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 4;
  const maxIndex = Math.max(0, instructors.length - itemsPerView);

  const goToPrevious = () => {
    setCurrentIndex(prev => Math.max(0, prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex(prev => Math.min(maxIndex, prev + 1));
  };

  const visibleInstructors = instructors.slice(currentIndex, currentIndex + itemsPerView);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 bg-gray-50">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-4 mb-4">
          <div className="h-px bg-teal-400 w-16"></div>
          <span className="text-teal-400 font-medium text-sm tracking-wider uppercase">
            Our Instructor
          </span>
          <div className="h-px bg-teal-400 w-16"></div>
        </div>
        <h2 className="text-4xl font-bold text-gray-900">
          Meet Our Expert Instructor
        </h2>
      </div>

      {/* Carousel Container */}
      <div className="relative">
        {/* Navigation Buttons */}
        <button
          onClick={goToPrevious}
          disabled={currentIndex === 0}
          className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-10 w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all duration-200 ${
            currentIndex === 0
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-white text-gray-700 hover:bg-orange-500 hover:text-white hover:shadow-xl'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={goToNext}
          disabled={currentIndex >= maxIndex}
          className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-10 w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all duration-200 ${
            currentIndex >= maxIndex
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-white text-gray-700 hover:bg-orange-500 hover:text-white hover:shadow-xl'
          }`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Instructor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleInstructors.map((instructor, index) => (
            <div
              key={instructor.id}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 relative group"
            >
              {/* Profile Image */}
              <div className="relative mb-6">
                <div className="w-24 h-24 mx-auto rounded-2xl overflow-hidden bg-gray-100">
                  <img
                    src={instructor.image}
                    alt={instructor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Social Icons */}
                <div className="absolute -bottom-3 right-1/2 translate-x-1/2">
                  <div className={`${instructor.bgColor} text-white p-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                    <div className="flex flex-col gap-1">
                      <div className="w-4 h-4 bg-white bg-opacity-20 rounded"></div>
                      <div className="w-4 h-4 bg-white bg-opacity-20 rounded"></div>
                      <div className="w-4 h-4 bg-white bg-opacity-20 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instructor Info */}
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {instructor.name}
                </h3>
                <p className="text-gray-500 text-sm">
                  {instructor.title}
                </p>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 text-gray-500">
                  <BookOpen className="w-4 h-4" />
                  <span className="text-sm">{instructor.courses}+ Courses</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">Students {instructor.students}+</span>
                </div>
              </div>

              {/* Share Button */}
              <div className="absolute top-4 right-4">
                <button className={`${instructor.bgColor} text-white p-2 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200`}>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M15 8a3 3 0 1 0-2.977-2.63l-4.94 2.47a3 3 0 1 0 0 4.319l4.94 2.47a3 3 0 1 0 .895-1.789l-4.94-2.47a3.027 3.027 0 0 0 0-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-8 gap-2">
          {Array.from({ length: maxIndex + 1 }, (_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentIndex
                  ? 'bg-orange-500 w-8'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Navigation Info */}
      <div className="text-center mt-4 text-sm text-gray-500">
        Showing {currentIndex + 1}-{Math.min(currentIndex + itemsPerView, instructors.length)} of {instructors.length} instructors
      </div>
    </div>
  );
};

export default InstructorCarousel;