
import { Play, ArrowRight, Gamepad2,  } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen relative overflow-hidden bg-gradient-to-br from-black via-red-950 to-black">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23dc2626%22 fill-opacity=%220.4%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="min-h-screen flex items-center">
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-block px-4 py-2 bg-gradient-to-r from-red-600/20 to-red-800/20 backdrop-blur-sm rounded-full border border-red-500/30">
                  <span className="text-red-400 font-medium">Narrative-Driven Gaming</span>
                </div>
                <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-white via-red-200 to-red-400 bg-clip-text text-transparent">
                    Where Stories
                  </span>
                  <br />
                  <span className="text-white">Drive the Race</span>
                </h1>
                <p className="text-xl text-gray-300 max-w-xl leading-relaxed">
                  Crafting emotionally charged, story-first games from the heart of Pondicherry. 
                  Every race, every choice, and every silence tells a story.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-500/25 flex items-center justify-center space-x-2">
                  <Play className="w-5 h-5" />
                  <span>Explore Nullway</span>
                </button>
                <button className="px-8 py-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white rounded-lg font-semibold transition-all duration-300 border border-white/20 hover:border-red-400/50 flex items-center justify-center space-x-2">
                  <span>Our Story</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Right Content - Cross-Platform Gaming Visual */}
            <div className="relative">
              <div className="bg-gradient-to-br from-red-500/10 to-red-900/5 backdrop-blur-sm rounded-3xl p-12 border border-red-500/20 shadow-2xl">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Play Everywhere</h3>
                  <p className="text-gray-400">Cross-platform gaming experiences</p>
                </div>

                {/* Gaming Platforms Illustration */}
                <div className="relative h-64 flex items-center justify-center">
                  {/* Outer Orbit Ring */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-52 h-52 rounded-full border-2 border-red-500/20"></div>
                  </div>

                  {/* Inner Orbit Ring */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-36 h-36 rounded-full border border-red-500/10"></div>
                  </div>

                  {/* Center Controller */}
                  <div className="absolute inset-0 flex items-center justify-center z-10">
                    <div className="relative">
                      <div className="absolute inset-0 bg-red-500/30 blur-2xl rounded-full animate-pulse"></div>
                      <Gamepad2 className="w-20 h-20 text-red-500 relative z-10" strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Outer Orbit - PC */}
                  <div className="absolute inset-0 flex items-center justify-center animate-[spin_25s_linear_infinite]">
                    <div className="absolute top-0 transform hover:scale-110 transition-transform duration-300 animate-[spin_25s_linear_infinite_reverse]">
                      <div className="bg-gradient-to-br from-gray-700/50 to-gray-900/50 backdrop-blur-sm rounded-xl p-3 border border-gray-600/40 shadow-lg">
                        
                      </div>
                    </div>
                  </div>

                  {/* Outer Orbit - Xbox (opposite side) */}
                  <div className="absolute inset-0 flex items-center justify-center animate-[spin_25s_linear_infinite]" style={{ animationDelay: '-12.5s' }}>
                    <div className="absolute top-0 transform hover:scale-110 transition-transform duration-300 animate-[spin_25s_linear_infinite_reverse]" style={{ animationDelay: '-12.5s' }}>
                      <div className="bg-gradient-to-br from-green-700/50 to-green-900/50 backdrop-blur-sm rounded-xl p-3 border border-green-600/40 shadow-lg">
                        
                      </div>
                    </div>
                  </div>

                  {/* Inner Orbit - PlayStation */}
                  <div className="absolute inset-0 flex items-center justify-center animate-[spin_18s_linear_infinite_reverse]">
                    <div className="absolute top-0 transform hover:scale-110 transition-transform duration-300 animate-[spin_18s_linear_infinite]">
                      <div className="bg-gradient-to-br from-blue-700/50 to-blue-900/50 backdrop-blur-sm rounded-xl p-3 border border-blue-600/40 shadow-lg">
                        
                      </div>
                    </div>
                  </div>

                  {/* Inner Orbit - Mobile (opposite side) */}
                  <div className="absolute inset-0 flex items-center justify-center animate-[spin_18s_linear_infinite_reverse]" style={{ animationDelay: '-9s' }}>
                    <div className="absolute top-0 transform hover:scale-110 transition-transform duration-300 animate-[spin_18s_linear_infinite]" style={{ animationDelay: '-9s' }}>
                      <div className="bg-gradient-to-br from-purple-700/50 to-purple-900/50 backdrop-blur-sm rounded-xl p-3 border border-purple-600/40 shadow-lg">
                        
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 right-10 w-4 h-4 bg-red-500 rounded-full opacity-60 animate-pulse"></div>
      <div className="absolute bottom-1/3 left-10 w-2 h-2 bg-red-400 rounded-full opacity-40 animate-bounce"></div>
      <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-red-600 rounded-full opacity-50"></div>
    </section>
  );
};

export default Hero;