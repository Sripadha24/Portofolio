import React from 'react';
import { CheckCircle, Target, Zap, Award } from 'lucide-react';
import { profileData } from '../data/profile';

const About = () => {
  return (
    <div className="min-h-screen bg-[#f9fafb] py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#5b21b6] mb-4">
            About Me
          </h1>
          <div className="w-24 h-1 bg-[#fbbf24] mx-auto"></div>
        </div>

        {/* Introduction */}
        <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 mb-12 border border-[#5b21b6]/10">
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              {profileData.about.intro}
            </p>
            <p className="text-gray-600 leading-relaxed">
              {profileData.about.experience}
            </p>
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {profileData.about.highlights.map((highlight, index) => {
            const icons = [Target, Zap, Award, CheckCircle];
            const Icon = icons[index % icons.length];
            
            return (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-[#5b21b6]/10"
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-[#5b21b6] rounded-lg flex items-center justify-center">
                      <Icon size={24} className="text-[#fbbf24]" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-gray-700 leading-relaxed">{highlight}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* What I Bring Section */}
        <div className="bg-gradient-to-br from-[#5b21b6] to-[#6d28d9] rounded-lg shadow-xl p-8 md:p-12 text-white">
          <h2 className="text-3xl font-bold text-[#fbbf24] mb-6 text-center">
            What I Bring to the Table
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#fbbf24] mb-2">Backend</div>
              <p className="text-[#f9fafb]/90">Robust Java & Spring Boot applications</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#fbbf24] mb-2">Enterprise</div>
              <p className="text-[#f9fafb]/90">ServiceNow workflows & automations</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#fbbf24] mb-2">Security</div>
              <p className="text-[#f9fafb]/90">VAPT & secure authentication</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
