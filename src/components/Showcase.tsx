import React from 'react';
import { Trophy, Download, Play, Star } from 'lucide-react';

const Showcase = () => {
  const achievements = [
    {
      icon: Trophy,
      title: 'Story-First Approach',
      description: 'Choices that drive the plot forward in every race',
      color: 'from-yellow-500 to-orange-600'
    },
    {
      icon: Star,
      title: 'Emotional Impact',
      description: 'Every race feels personal and meaningful',
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: Download,
      title: 'Atmospheric Universe',
      description: 'Darkly beautiful cyber-noir and desert highways',
      color: 'from-green-500 to-teal-600'
    }
  ];

  const latestGame = {
    title: 'Nullway',
    subtitle: 'Every road has a story',
    description: 'A narrative-driven racing experience where players navigate through intense story arcs, each race shaping their relationships, reputation, and fate in a collapsing world of loyalty and betrayal.',
    image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=1200',
    features: ['Cinematic Storytelling', 'Emotional Racing', 'Player Choices', 'Immersive World']
  };

  return (
    <section id="showcase" className="py-24 bg-gradient-to-br from-red-950 via-black to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-red-500 to-red-300 bg-clip-text text-transparent">
              Nullway Showcase
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover our flagship narrative-driven racing experience and the emotional storytelling that defines us.
          </p>
        </div>

        {/* Featured Game Showcase */}
        <div className="mb-20">
          <div className="bg-gradient-to-br from-red-500/10 to-red-900/10 backdrop-blur-sm rounded-3xl border border-red-500/20 shadow-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-8 p-8 lg:p-12">
              <div className="space-y-6">
                <div>
                  <div className="inline-block px-4 py-2 bg-gradient-to-r from-red-600/30 to-red-800/30 backdrop-blur-sm rounded-full border border-red-500/40 mb-4">
                    <span className="text-red-400 font-medium">In Development</span>
                  </div>
                  <h3 className="text-4xl font-bold text-white mb-2">{latestGame.title}</h3>
                  <p className="text-xl text-red-400 font-semibold mb-4">{latestGame.subtitle}</p>
                  <p className="text-gray-300 text-lg leading-relaxed mb-6">
                    {latestGame.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <h4 className="text-white font-semibold text-lg">Key Features:</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {latestGame.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-500/25 flex items-center justify-center space-x-2">
                    <Play className="w-5 h-5" />
                    <span>Watch Trailer</span>
                  </button>
                  <button className="px-8 py-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white rounded-lg font-semibold transition-all duration-300 border border-white/20 hover:border-red-400/50">
                    Wishlist on Steam
                  </button>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
                  <img 
                    src={latestGame.image} 
                    alt={latestGame.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-gradient-to-r from-red-600 to-red-700 rounded-full flex items-center justify-center shadow-lg">
                  <Play className="w-8 h-8 text-white ml-1" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-red-500/5 to-red-900/5 backdrop-blur-sm rounded-2xl p-6 border border-red-500/10 shadow-lg hover:shadow-red-500/20 transition-all duration-300 hover:-translate-y-2 text-center"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${achievement.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                <achievement.icon className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2">{achievement.title}</h4>
              <p className="text-gray-400">{achievement.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Showcase;