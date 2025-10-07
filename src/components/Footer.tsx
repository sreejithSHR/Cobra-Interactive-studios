import React from 'react';
import { Gamepad2, Facebook, Twitter, Instagram, Youtube, Github, Linkedin } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  const footerLinks = {
    Company: ['About Us', 'Our Story', 'The Team', 'Blog'],
    Games: ['Nullway', 'Development Blog', 'Coming Soon', 'Updates'],
    Community: ['Discord', 'Steam', 'Itch.io', 'Social Media'],
    Legal: ['Privacy Policy', 'Terms of Service', 'EULA', 'Cookies']
  };

  return (
    <footer className="bg-gradient-to-br from-black via-red-950/20 to-black border-t border-red-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="p-2 bg-gradient-to-br from-red-600 to-red-800 rounded-lg shadow-lg">
                <span className="text-white text-2xl">🐍</span>
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-red-500 to-red-300 bg-clip-text text-transparent">
                Cobra Interactive
              </span>
            </div>
            
            <p className="text-gray-400 leading-relaxed mb-6">
              Crafting emotionally charged, story-first games from the heart of Pondicherry. 
              Where stories drive the race and every choice matters.
            </p>
            
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2 bg-gradient-to-br from-red-500/10 to-red-900/5 backdrop-blur-sm rounded-lg border border-red-500/20 text-gray-400 hover:text-white hover:border-red-500/50 transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold text-lg mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link, index) => (
                  <li key={index}>
                    <a 
                      href="#" 
                      className="text-gray-400 hover:text-red-400 transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-red-500/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400">
              <p>&copy; 2024 Cobra Interactive Studios. All rights reserved.</p>
            </div>
            
            <div className="flex items-center space-x-6">
              <span className="text-gray-400">Made with 🐍 in</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-red-400 font-medium">Pondicherry, India</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;