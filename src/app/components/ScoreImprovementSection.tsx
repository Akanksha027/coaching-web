"use client";
import React from 'react';

const ScoreImprovementSection: React.FC = () => {
  // Alumni logos data - you can replace these with actual logo URLs


  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-light text-gray-600 mb-4">
            Record Breaking Score Improvement
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Join the movement: EMPOWER's alumni generate bell-curve shifting results
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Average Point Improvement */}
          <div className="text-center">
            <div className="text-6xl md:text-7xl font-light text-green-500 mb-2">
              8.3
            </div>
            <p className="text-green-500 text-lg font-medium">
              Average Point Improvement
            </p>
          </div>

          {/* Students Count */}
          <div className="text-center">
            <div className="text-6xl md:text-7xl font-light text-green-500 mb-2">
              100,000+
            </div>
            <p className="text-green-500 text-lg font-medium">
              Students Who Have Used EMPOWER
            </p>
          </div>

          {/* Rating */}
          <div className="text-center">
            <div className="text-6xl md:text-7xl font-light text-green-500 mb-2">
              4.9/5.0
            </div>
            <p className="text-green-500 text-lg font-medium">
              Rating at GRE Prep Club & Trust Pilot
            </p>
          </div>
        </div>

      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 20s linear infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default ScoreImprovementSection;