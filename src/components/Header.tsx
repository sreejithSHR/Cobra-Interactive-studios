'use client';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';


const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Works', href: '#works' },
    { name: 'Showcase', href: '#showcase' },
    { name: 'Partners', href: '#partners' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] sm:w-[85%] lg:w-[75%] 
        transition-all duration-500 ${scrolled ? 'opacity-95 scale-[0.99]' : 'opacity-100 scale-100'}`}
    >
      <nav
        className={`flex items-center justify-between px-5 sm:px-8 py-3 rounded-2xl 
          border border-red-500/30 backdrop-blur-xl 
          transition-all duration-500 shadow-[0_0_25px_rgba(255,0,0,0.2)]
          ${isMenuOpen ? 'bg-black/80' : 'bg-black/50'}`}
      >
        {/* Logo */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
            
          <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-red-500 to-red-300 bg-clip-text text-transparent tracking-wide">
            Cobra Interactive
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6 lg:space-x-10">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-gray-300 relative group font-medium tracking-wide text-sm lg:text-base"
            >
              {item.name}
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-red-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-gray-200 hover:text-red-400 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Glow Border */}
        <div className="absolute inset-0 rounded-2xl border border-red-500/40 opacity-50 blur-[2px] pointer-events-none" />
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mt-2 w-full bg-black/80 backdrop-blur-xl border border-red-500/30 rounded-2xl py-4 shadow-[0_0_15px_rgba(255,0,0,0.2)] animate-fadeIn">
          <div className="flex flex-col items-center space-y-3">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-gray-300 hover:text-red-400 transition-all duration-300 font-medium text-base py-2 w-full text-center"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
