import React from 'react';
import Image from 'next/image';
import { Play, Download, Search, User, Grid3X3 } from 'lucide-react';

const EduXiLanding: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-teal-600 rounded flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-sm"></div>
              </div>
              <span className="text-xl font-bold text-gray-900">Eduxi</span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-900 font-medium hover:text-teal-600 transition-colors">
                Home
              </a>
              <a href="#" className="text-gray-600 hover:text-teal-600 transition-colors">
                About
              </a>
              <a href="#" className="text-gray-600 hover:text-teal-600 transition-colors">
                Service
              </a>
              <a href="#" className="text-gray-600 hover:text-teal-600 transition-colors">
                Contact
              </a>
            </nav>

            {/* Right Icons */}
            <div className="flex items-center space-x-4">
              <Search className="w-5 h-5 text-gray-600 cursor-pointer hover:text-teal-600 transition-colors" />
              <User className="w-5 h-5 text-gray-600 cursor-pointer hover:text-teal-600 transition-colors" />
              <Grid3X3 className="w-5 h-5 text-gray-600 cursor-pointer hover:text-teal-600 transition-colors" />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
                Education at
                <br />
                Your{' '}
                <span className="relative">
                  <span className="bg-yellow-400 px-3 py-1 rounded-lg">
                    Fingertips
                  </span>
                </span>
              </h1>
            </div>

            <p className="text-lg text-gray-600 max-w-md">
              Enhance Your Knowledge with Our Engaging and Affordable Online Education Courses
            </p>

            {/* Action Buttons */}
            <div className="flex items-center space-x-4">
              <button className="bg-teal-600 text-white px-6 py-3 rounded-full font-medium hover:bg-teal-700 transition-colors flex items-center space-x-2">
                <span>Explore Now</span>
                <Download className="w-4 h-4" />
              </button>
              <button className="bg-yellow-400 text-gray-900 p-3 rounded-full hover:bg-yellow-500 transition-colors">
                <Play className="w-5 h-5" />
              </button>
              <span className="text-gray-700 font-medium">Watch Demo</span>
            </div>

            {/* Student Avatars and Discount */}
            <div className="flex items-center space-x-6">
              {/* Student Avatars */}
              <div className="flex items-center">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 bg-pink-200 rounded-full border-2 border-white overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-pink-300 to-pink-400"></div>
                  </div>
                  <div className="w-10 h-10 bg-blue-200 rounded-full border-2 border-white overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-blue-300 to-blue-400"></div>
                  </div>
                  <div className="w-10 h-10 bg-purple-200 rounded-full border-2 border-white overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-purple-300 to-purple-400"></div>
                  </div>
                  <div className="w-10 h-10 bg-yellow-200 rounded-full border-2 border-white overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-yellow-300 to-yellow-400"></div>
                  </div>
                </div>
                <div className="ml-2 w-10 h-10 bg-gray-700 rounded-full border-2 border-white flex items-center justify-center">
                  <span className="text-white text-sm">→</span>
                </div>
              </div>

              {/* Discount Badge */}
              <div className="bg-white rounded-lg p-4 shadow-sm border">
                <div className="text-2xl font-bold text-gray-900">50% off</div>
                <div className="text-sm text-gray-600">
                  Join our course now
                  <br />
                  and get 50% off
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-teal-100 to-blue-100 rounded-full w-110 h-130 mx-auto overflow-hidden">
              {/* Student Image */}
              <Image
                src="/student.png" // Replace with your actual image path
                alt="Student with books and backpack"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16">
          <div className="bg-teal-600 rounded-2xl p-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
              <div>
                <div className="text-4xl font-bold mb-2">12k</div>
                <div className="text-teal-100">Success Stories</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">16k</div>
                <div className="text-teal-100">Expert Instructor</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">30k</div>
                <div className="text-teal-100">Hours Tutored</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">50k</div>
                <div className="text-teal-100">Active Student</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EduXiLanding;