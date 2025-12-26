import React, { useState } from 'react';
import { Mail, Linkedin, Github, Send, CheckCircle } from 'lucide-react';
import { profileData } from '../data/profile';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: '93bb91a5-425d-4141-bbab-6405b4a1e9fc',
          ...formData
        })
      });

      const result = await response.json();
      
      if (result.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#5b21b6] mb-4">
            Get In Touch
          </h1>
          <div className="w-24 h-1 bg-[#fbbf24] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, collaborations, or just connecting 
            with fellow developers. Feel free to reach out!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-2xl font-bold text-[#5b21b6] mb-6">
              Contact Information
            </h2>
            
            <div className="space-y-6">
              <a
                href={`mailto:${profileData.email}`}
                className="flex items-start p-4 bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-[#5b21b6]/10 group"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#5b21b6] rounded-lg flex items-center justify-center group-hover:bg-[#6d28d9] transition-colors">
                    <Mail size={24} className="text-[#fbbf24]" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-[#5b21b6] mb-1">Email</h3>
                  <p className="text-gray-600">{profileData.email}</p>
                </div>
              </a>

              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start p-4 bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-[#5b21b6]/10 group"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#5b21b6] rounded-lg flex items-center justify-center group-hover:bg-[#6d28d9] transition-colors">
                    <Linkedin size={24} className="text-[#fbbf24]" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-[#5b21b6] mb-1">LinkedIn</h3>
                  <p className="text-gray-600">Connect on LinkedIn</p>
                </div>
              </a>

              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start p-4 bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-[#5b21b6]/10 group"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#5b21b6] rounded-lg flex items-center justify-center group-hover:bg-[#6d28d9] transition-colors">
                    <Github size={24} className="text-[#fbbf24]" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-[#5b21b6] mb-1">GitHub</h3>
                  <p className="text-gray-600">View my repositories</p>
                </div>
              </a>
            </div>

            
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold text-[#5b21b6] mb-6">
              Send a Message
            </h2>
            
            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-6 border border-[#5b21b6]/10">
              <div className="mb-4">
                <label htmlFor="name" className="block text-sm font-semibold text-[#5b21b6] mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5b21b6] focus:border-transparent transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-semibold text-[#5b21b6] mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5b21b6] focus:border-transparent transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div className="mb-4">
                <label htmlFor="subject" className="block text-sm font-semibold text-[#5b21b6] mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5b21b6] focus:border-transparent transition-all"
                  placeholder="Project Inquiry"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-semibold text-[#5b21b6] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5b21b6] focus:border-transparent transition-all resize-none"
                  placeholder="Your message here..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center px-6 py-3 bg-[#5b21b6] text-[#fbbf24] rounded-lg font-semibold hover:bg-[#6d28d9] transition-all duration-300 hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <Send size={20} className="mr-2" />
                    Send Message
                  </>
                )}
              </button>

              {submitStatus === 'success' && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center text-green-700">
                  <CheckCircle size={20} className="mr-2" />
                  <span>Message sent successfully!</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                  <span>Failed to send message. Please try again or contact directly via email.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
