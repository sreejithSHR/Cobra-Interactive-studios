import { useState, useEffect } from 'react';
import { Mail,  Play, Menu, X,  } from 'lucide-react';

function FloatingNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setIsScrolled(currentScrollY > 50);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <>
      {/* Main Floating Navbar */}
      <nav className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-700 ease-out ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-32 opacity-0'
      }`}>
        {/* Floating Container */}
        <div className="relative">
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-red-500/20 blur-xl rounded-3xl -z-10 animate-pulse"></div>
          
          {/* Main Navbar */}
          <div className={`bg-black/90 backdrop-blur-2xl border-2 border-red-500/40 rounded-2xl shadow-2xl shadow-red-900/30 transition-all duration-500 hover:shadow-red-900/40 hover:border-red-500/60 ${
            isScrolled ? 'py-3 px-6 scale-95' : 'py-4 px-8 scale-100'
          }`}>
            <div className="flex items-center justify-between gap-8">
              {/* Logo with enhanced glow */}
             <div className="flex items-center gap-3 group cursor-pointer">
  <div className="relative">
    <div className="relative w-16 h-12 bg-gradient-to-br from-gray-900 to-black border-2 border-red-500/60 rounded-full flex items-center justify-center overflow-hidden group-hover:border-red-400 group-hover:scale-110 transition-all duration-300 shadow-lg shadow-red-900/20">
      <img
        src="/logo.svg"
        alt="Logo"
        className="w-full h-full object-contain p-1"
      />
    </div>
  </div>
  <span className="font-black bg-gradient-to-r from-gray-200 to-red-400 bg-clip-text text-transparent text-lg tracking-tight">
    COBRA
  </span>
</div>



              {/* Navigation Items */}
              <div className="hidden md:flex items-center gap-1 bg-black/40 rounded-xl p-1 border border-red-500/20">
                {['Projects', 'Studio', 'Careers', 'News'].map((item) => (
                  <a 
                    key={item}
                    href="#" 
                    className="px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-red-500/20 rounded-lg transition-all duration-300 font-medium group relative"
                  >
                    {item}
                    <span className="absolute inset-0 bg-red-500/10 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300 -z-10"></span>
                  </a>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="hidden md:flex items-center gap-2">
                <button className="group px-4 py-2 text-sm text-gray-300 hover:text-white bg-black/40 hover:bg-red-500/20 rounded-lg transition-all duration-300 flex items-center gap-2 border border-red-500/30 hover:border-red-500/60 hover:scale-105">
                  <Play className="w-4 h-4" />
                  Showreel
                </button>
                
                <button className="group px-4 py-2 text-sm bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 shadow-lg shadow-red-900/30 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  <Mail className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">Contact</span>
                </button>
              </div>

              {/* Mobile Menu Button */}
              <button 
                className="md:hidden w-12 h-12 flex items-center justify-center bg-red-500/10 hover:bg-red-500/20 border-2 border-red-500/40 rounded-xl transition-all duration-300 hover:scale-110"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5 text-red-400" />
                ) : (
                  <Menu className="w-5 h-5 text-red-400" />
                )}
              </button>
            </div>
          </div>

          {/* Floating Particles */}
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full blur-sm animate-bounce"></div>
          <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-red-400 rounded-full blur-sm animate-bounce delay-300"></div>
        </div>

        {/* Mobile Menu - Floating Panel */}
        <div className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-4 w-72 bg-black/95 backdrop-blur-2xl border-2 border-red-500/40 rounded-2xl shadow-2xl shadow-red-900/30 transition-all duration-500 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 opacity-100 visible scale-100' : 'max-h-0 opacity-0 invisible scale-95'
        }`}>
          <div className="p-4 space-y-2">
            {['Projects', 'Studio', 'Careers', 'News', 'Contact'].map((item, index) => (
              <a
                key={item}
                href="#"
                className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-red-500/10 rounded-xl transition-all duration-300 font-medium group"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-2 h-2 bg-red-500 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                {item}
              </a>
            ))}
            
            <div className="pt-4 space-y-2">
              <button className="w-full px-4 py-3 text-gray-300 hover:text-white hover:bg-red-500/10 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 border-2 border-red-500/40 hover:border-red-500/60">
                <Play className="w-4 h-4" />
                Watch Showreel
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Enhanced Background Glow */}
      <div className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-40 transition-all duration-700 ease-out ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-32 opacity-0'
      }`}>
        <div className="w-96 h-24 bg-red-500/20 blur-3xl rounded-full animate-pulse"></div>
      </div>
    </>
  );
}

export default FloatingNavbar;