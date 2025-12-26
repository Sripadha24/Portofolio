import React from 'react';

const SkillGroup = ({ category, skills }) => {
  return (
    <div className="bg-[#f9fafb] border border-[#5b21b6]/10 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300">
      <h3 className="text-xl font-bold text-[#5b21b6] mb-4 pb-2 border-b-2 border-[#fbbf24]">
        {category}
      </h3>
      <div className="space-y-3">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="flex items-center group"
          >
            <span className="w-2 h-2 bg-[#fbbf24] rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
            <span className="text-gray-700 group-hover:text-[#5b21b6] transition-colors font-medium">
              {skill}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillGroup;
