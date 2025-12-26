import React from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';
import { profileData } from '../data/profile';

const Footer = () => {
  return (
    <footer className="bg-[#5b21b6] text-[#f9fafb] py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-center md:text-left">
            <p className="text-lg font-semibold text-[#fbbf24]">{profileData.name}</p>
            <p className="text-sm text-[#f9fafb]/80">{profileData.title}</p>
          </div>

          <div className="flex space-x-6">
            <a
              href={`mailto:${profileData.email}`}
              className="text-[#f9fafb] hover:text-[#fbbf24] transition-colors"
              aria-label="Email"
            >
              <Mail size={24} />
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f9fafb] hover:text-[#fbbf24] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f9fafb] hover:text-[#fbbf24] transition-colors"
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-[#fbbf24]/20 text-center">
          <p className="text-sm text-[#f9fafb]/70">
            © {new Date().getFullYear()} {profileData.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
