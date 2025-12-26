import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Code, Shield, Server } from 'lucide-react';
import { profileData } from '../data/profile';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#5b21b6] via-[#6d28d9] to-[#7c3aed] text-white py-20 md:py-32">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-[#fbbf24] animate-fade-in">
              {profileData.name}
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-[#f9fafb]">
              {profileData.title}
            </h2>
            <p className="text-lg md:text-xl text-[#f9fafb]/90 mb-8 max-w-2xl mx-auto">
              {profileData.tagline}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/projects"
                className="inline-flex items-center px-8 py-3 bg-[#fbbf24] text-[#5b21b6] rounded-lg font-semibold hover:bg-[#f9fafb] transition-all duration-300 hover:scale-105 shadow-lg"
              >
                View Projects
                <ArrowRight size={20} className="ml-2" />
              </Link>
              <button
                onClick={() => alert('Please add your resume PDF file to enable download functionality.')}
                className="inline-flex items-center px-8 py-3 bg-transparent border-2 border-[#fbbf24] text-[#fbbf24] rounded-lg font-semibold hover:bg-[#fbbf24] hover:text-[#5b21b6] transition-all duration-300 hover:scale-105"
              >
                <Download size={20} className="mr-2" />
                Download Resume
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Highlights Section */}
      <section className="py-16 bg-[#f9fafb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-[#5b21b6]/10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#5b21b6] rounded-full mb-4">
                <Server size={32} className="text-[#fbbf24]" />
              </div>
              <h3 className="text-xl font-bold text-[#5b21b6] mb-2">Backend Development</h3>
              <p className="text-gray-600">Expertise in Java, Spring Boot, and RESTful API design</p>
            </div>

            <div className="text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-[#5b21b6]/10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#5b21b6] rounded-full mb-4">
                <Code size={32} className="text-[#fbbf24]" />
              </div>
              <h3 className="text-xl font-bold text-[#5b21b6] mb-2">Enterprise Platforms</h3>
              <p className="text-gray-600">ServiceNow certified developer and administrator</p>
            </div>

            <div className="text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-[#5b21b6]/10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#5b21b6] rounded-full mb-4">
                <Shield size={32} className="text-[#fbbf24]" />
              </div>
              <h3 className="text-xl font-bold text-[#5b21b6] mb-2">Security Focus</h3>
              <p className="text-gray-600">JWT, RBAC, and VAPT knowledge for secure systems</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#5b21b6] mb-4">
            Let's Build Something Great Together
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            I'm passionate about creating scalable, secure backend systems and enterprise solutions.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-8 py-3 bg-[#5b21b6] text-[#fbbf24] rounded-lg font-semibold hover:bg-[#6d28d9] transition-all duration-300 hover:scale-105 shadow-lg"
          >
            Get In Touch
            <ArrowRight size={20} className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
