import React from 'react';
import ProjectCard from '../components/ProjectCard';
import { projectsData } from '../data/projects';
import { Briefcase } from 'lucide-react';

const Projects = () => {
  return (
    <div className="min-h-screen bg-[#f9fafb] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#5b21b6] rounded-full mb-4">
            <Briefcase size={32} className="text-[#fbbf24]" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#5b21b6] mb-4">
            Projects
          </h1>
          <div className="w-24 h-1 bg-[#fbbf24] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore my work showcasing enterprise-grade backend development, 
            secure authentication, and scalable architecture design.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 max-w-4xl mx-auto">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* More Projects Coming Section */}
        <div className="mt-16 text-center bg-white rounded-lg shadow-lg p-8 border border-[#5b21b6]/10">
          <h2 className="text-2xl font-bold text-[#5b21b6] mb-4">
            More Projects Coming Soon
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            I'm continuously working on new projects involving microservices architecture, 
            cloud deployments, and advanced ServiceNow implementations. Stay tuned!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Projects;
