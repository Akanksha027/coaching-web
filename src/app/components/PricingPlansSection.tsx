import React from 'react';
import { Check, ArrowRight } from 'lucide-react';

const PricingPlansSection: React.FC = () => {
  const plans = [
    {
      name: "Starter",
      price: "$58.65",
      period: "/Month",
      description: "Perfect for small cafés and startups",
      bgColor: "bg-yellow-50",
      buttonStyle: "bg-transparent border-2 border-yellow-600 text-yellow-700 hover:bg-yellow-100",
      checkColor: "text-green-600",
      features: [
        "Access to free courses",
        "Limited quiz attempts",
        "Certificate of completion",
        "Community forum access",
        "Mobile-friendly learning",
        "Email Support"
      ]
    },
    {
      name: "Pro",
      price: "$99.35",
      period: "/Month",
      description: "Ideal for busy restaurants and growing teams",
      bgColor: "bg-blue-100",
      buttonStyle: "bg-transparent border-2 border-blue-600 text-blue-700 hover:bg-blue-200",
      checkColor: "text-blue-600",
      features: [
        "Access to free courses",
        "Limited quiz attempts",
        "Certificate of completion",
        "Community forum access",
        "Mobile-friendly learning",
        "Email Support"
      ]
    },
    {
      name: "Enterprise",
      price: "$156.08",
      period: "/Month",
      description: "Best for large or multi-outlet restaurants",
      bgColor: "bg-purple-100",
      buttonStyle: "bg-transparent border-2 border-purple-400 text-purple-600 hover:bg-blue-200",
      checkColor: "text-purple-600",
      features: [
        "Access to free courses",
        "Limited quiz attempts",
        "Certificate of completion",
        "Community forum access",
        "Mobile-friendly learning",
        "Email Support"
      ]
    }
  ];

  return (
    <div className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Pick the plan that
            <br />
            works best for you.
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from a variety of flexible plans designed to match your learning 
            goals and schedule, making education easy and affordable.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`${plan.bgColor} rounded-3xl p-8 relative transition-transform hover:scale-105 duration-300`}
            >
              {/* Plan Header */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <div className="flex items-baseline mb-3">
                  <span className="text-4xl font-bold text-gray-900">
                    {plan.price}
                  </span>
                  <span className="text-gray-600 ml-1">
                    {plan.period}
                  </span>
                </div>
                <p className="text-gray-600 text-sm">
                  {plan.description}
                </p>
              </div>

              {/* Get Started Button */}
              <button className={`w-full py-4 px-6 rounded-full font-semibold text-lg transition-colors duration-200 mb-8 ${plan.buttonStyle}`}>
                Get Started
              </button>

              {/* Features List */}
              <div className="space-y-4">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center space-x-3">
                    <Check className={`w-5 h-5 ${plan.checkColor} flex-shrink-0`} />
                    <span className="text-gray-700 text-sm">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Explore More Button */}
        <div className="text-center">
          <button className="inline-flex items-center space-x-3 bg-black text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            <span>Explore More Plans</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          
          {/* Additional Info */}
      
        </div>

        {/* Features Comparison or Additional Info */}
      
      
      </div>
    </div>
  );
};

export default PricingPlansSection;