'use client'

import React from 'react'

export default function CTASection() {
  return (
    <section className="bg-[#edede9] text-gray-900 py-20 px-6 text-center max-w-7xl mx-auto rounded-4xl">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold mb-4">
          Ready to Boost Your GRE Score?
        </h2>
        <p className="text-lg mb-8">
          Join 10,000+ students who improved their GRE scores with expert one-on-one guidance.
        </p>
        <button
          onClick={() => window.location.href = '#pricing'} // adjust this anchor as per your pricing section ID
          className="bg-green-400 hover:bg-green-600 transition-colors duration-300 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg"
        >
          View Plans & Get Started
        </button>
      </div>
    </section>
  )
}
