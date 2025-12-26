import React from 'react';
import { certificationsData } from '../data/certifications';
import { Award, Shield, Code, Trophy, Cloud, CloudCog, ShieldCheck } from 'lucide-react';

const iconMap = {
  Shield: Shield,
  Code: Code,
  Award: Award,
  Trophy: Trophy,
  Cloud: Cloud,
  CloudCog: CloudCog,
  ShieldCheck: ShieldCheck
};

const Certifications = () => {
  return (
    <div className="min-h-screen bg-[#f9fafb] py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#5b21b6] rounded-full mb-4">
            <Award size={32} className="text-[#fbbf24]" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#5b21b6] mb-4">
            Certifications
          </h1>
          <div className="w-24 h-1 bg-[#fbbf24] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional certifications validating my expertise in ServiceNow, Java, 
            Cloud platforms, and Security.
          </p>
        </div>

        {/* Certifications by Category */}
        <div className="space-y-12">
          {certificationsData.map((categoryData, categoryIndex) => (
            <div key={categoryIndex}>
              <h2 className="text-2xl font-bold text-[#5b21b6] mb-6 pb-2 border-b-2 border-[#fbbf24]">
                {categoryData.category}
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {categoryData.certifications.map((cert, certIndex) => {
                  const Icon = iconMap[cert.icon] || Award;
                  return (
                    <div
                      key={certIndex}
                      className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-[#5b21b6]/10"
                    >
                      <div className="flex items-start">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-[#5b21b6] rounded-lg flex items-center justify-center">
                            <Icon size={24} className="text-[#fbbf24]" />
                          </div>
                        </div>
                        <div className="ml-4 flex-1">
                          <h3 className="text-lg font-semibold text-[#5b21b6] mb-2">
                            {cert.name}
                          </h3>
                          <p className="text-sm text-gray-600 font-medium">
                            Issued by: <span className="text-[#fbbf24]">{cert.issuer}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 bg-gradient-to-br from-[#5b21b6] to-[#6d28d9] rounded-lg shadow-xl p-8 text-white text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[#fbbf24] mb-4">
            Committed to Excellence
          </h2>
          <p className="text-[#f9fafb]/90 max-w-2xl mx-auto leading-relaxed">
            These certifications represent my dedication to continuous learning and 
            professional growth in backend development, enterprise platforms, and security best practices.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Certifications;
