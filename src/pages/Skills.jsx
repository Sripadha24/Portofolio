import React from 'react';
import SkillGroup from '../components/SkillGroup';
import { skillsData } from '../data/skills';

const Skills = () => {
  return (
    <div className="min-h-screen bg-[#f9fafb] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#5b21b6] mb-4">
            Technical Skills
          </h1>
          <div className="w-24 h-1 bg-[#fbbf24] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise across backend development, 
            enterprise platforms, security, and essential tools.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(skillsData).map(([category, skills]) => (
            <SkillGroup key={category} category={category} skills={skills} />
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-white rounded-lg shadow-lg p-8 border border-[#5b21b6]/10">
          <h2 className="text-2xl font-bold text-[#5b21b6] mb-4 text-center">
            Continuous Learning
          </h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto leading-relaxed">
            I stay updated with the latest technologies and best practices in backend development, 
            enterprise solutions, and security. Always eager to learn new frameworks, tools, 
            and methodologies to deliver better solutions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Skills;
