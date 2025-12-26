import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-[#f9fafb] border border-[#5b21b6]/10 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
      <div className="bg-gradient-to-br from-[#5b21b6] to-[#6d28d9] p-6">
        <h3 className="text-2xl font-bold text-[#fbbf24] mb-2">{project.title}</h3>
        <p className="text-[#f9fafb] text-sm font-medium">{project.subtitle}</p>
      </div>

      <div className="p-6">
        <p className="text-gray-700 mb-4 leading-relaxed">{project.description}</p>

        <div className="mb-4">
          <h4 className="text-sm font-semibold text-[#5b21b6] mb-2 uppercase tracking-wide">Key Features</h4>
          <ul className="space-y-2">
            {project.features.map((feature, index) => (
              <li key={index} className="text-sm text-gray-600 flex items-start">
                <span className="text-[#fbbf24] mr-2 mt-1">•</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-4">
          <h4 className="text-sm font-semibold text-[#5b21b6] mb-2 uppercase tracking-wide">Technologies</h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-[#5b21b6] text-[#fbbf24] text-xs font-medium rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {project.highlights && (
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-[#5b21b6] mb-2 uppercase tracking-wide">Highlights</h4>
            <ul className="space-y-1">
              {project.highlights.map((highlight, index) => (
                <li key={index} className="text-sm text-gray-600 flex items-start">
                  <span className="text-[#fbbf24] mr-2">✓</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {project.githubLink && (
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-[#5b21b6] text-[#fbbf24] rounded-lg hover:bg-[#6d28d9] transition-colors font-medium"
          >
            <Github size={18} className="mr-2" />
            View on GitHub
            <ExternalLink size={16} className="ml-2" />
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
