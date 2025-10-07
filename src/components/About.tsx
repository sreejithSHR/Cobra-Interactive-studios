import React from 'react';
import { Users, Target, Award, Zap, Play } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Users,
      title: 'Tight-Knit Team',
      description: 'A passionate group of developers, writers, and artists who share one goal: make players feel something real'
    },
    {
      icon: Target,
      title: 'Story-First Focus',
      description: 'Every race, every choice, and every silence tells a story that moves players emotionally'
    },
    {
      icon: Award,
      title: 'Cinematic Quality',
      description: 'Independent games that rival cinematic storytelling with emotional depth'
    },
    {
      icon: Zap,
      title: 'Narrative Systems',
      description: 'Immersive cinematics and player-driven consequences that make each story personal'
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-gray-950 via-black to-red-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-red-500 to-red-300 bg-clip-text text-transparent">
              About Cobra Interactive
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We don't just make games — we tell stories that stay with you. Based in Pondicherry, 
            we blend artistry, technology, and emotional depth to deliver narratives that players feel, not just play.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white">Our Vision</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              Cobra Interactive was founded in Pondicherry with the belief that independent games can rival 
              cinematic storytelling. Our small but passionate team combines artistry, technology, and 
              emotional depth to deliver narratives that players feel, not just play.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Based in the serene coastal city of Pondicherry, our environment fuels our creativity — 
              blending calm introspection with bold experimentation. We focus on narrative systems, 
              immersive cinematics, and player-driven consequences.
            </p>
            <div className="flex items-center space-x-4 pt-4">
              <div className="w-12 h-12 bg-gradient-to-r from-red-600 to-red-700 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">🐍</span>
              </div>
              <div>
                <div className="text-white font-semibold">Pondicherry Based</div>
                <div className="text-gray-400 text-sm">Where stories come to life</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-red-500/10 to-red-900/5 backdrop-blur-sm rounded-3xl p-8 border border-red-500/20 shadow-2xl">
            <div className="aspect-video bg-gradient-to-br from-black to-red-950 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Play className="w-10 h-10 text-white ml-1" />
                </div>
                <p className="text-gray-300">The Team Behind the Stories</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-red-500/5 to-red-900/5 backdrop-blur-sm rounded-2xl p-6 border border-red-500/10 shadow-lg hover:shadow-red-500/10 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-red-600 to-red-700 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">{feature.title}</h4>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;