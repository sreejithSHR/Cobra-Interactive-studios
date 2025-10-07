import React from 'react';
import { Calendar, MapPin, Users, Lightbulb, Code, Gamepad2 } from 'lucide-react';

const Works = () => {
  const timelineEvents = [
    {
      date: 'Early 2024',
      title: 'The Vision',
      description: 'Founded in Pondicherry with a dream to create emotionally-driven racing games that blur the line between storytelling and gameplay.',
      icon: Lightbulb,
      image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800',
      milestone: 'Studio Founded'
    },
    {
      date: 'March 2024',
      title: 'Team Assembly',
      description: 'Gathered a passionate team of 5 developers, writers, and artists united by one goal: make players feel something real.',
      icon: Users,
      image: 'https://images.pexels.com/photos/586063/pexels-photo-586063.jpeg?auto=compress&cs=tinysrgb&w=800',
      milestone: 'Team Complete'
    },
    {
      date: 'May 2024',
      title: 'Nullway Concept',
      description: 'Began development of our flagship title - a narrative-driven racing experience where every road has a story.',
      icon: Gamepad2,
      image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=800',
      milestone: 'First Game'
    },
    {
      date: 'July 2024',
      title: 'Creative Partnerships',
      description: 'Established collaborations with Aurora Studios, Vertex Core, and other creative partners to expand our storytelling universe.',
      icon: MapPin,
      image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
      milestone: 'Partnerships'
    },
    {
      date: 'September 2024',
      title: 'Technical Foundation',
      description: 'Built our narrative systems, immersive cinematics, and player-driven consequence mechanics.',
      icon: Code,
      image: 'https://images.pexels.com/photos/1742370/pexels-photo-1742370.jpeg?auto=compress&cs=tinysrgb&w=800',
      milestone: 'Tech Stack'
    },
    {
      date: 'Present',
      title: 'The Journey Continues',
      description: 'Currently developing Nullway and exploring new ways to blend high-speed action with cinematic storytelling.',
      icon: Calendar,
      image: 'https://images.pexels.com/photos/1591056/pexels-photo-1591056.jpeg?auto=compress&cs=tinysrgb&w=800',
      milestone: 'In Progress'
    }
  ];

  return (
    <section id="works" className="py-24 bg-gradient-to-br from-black via-red-950/20 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-red-500 to-red-300 bg-clip-text text-transparent">
              Studio Timeline
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            The journey of building Cobra Interactive Studios from vision to reality, one milestone at a time.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-red-500 via-red-600 to-red-700 transform md:-translate-x-0.5"></div>
          
          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <div 
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Node */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-gradient-to-r from-red-500 to-red-600 rounded-full border-4 border-black transform -translate-x-2 md:-translate-x-2 z-10 shadow-lg shadow-red-500/50"></div>
                
                {/* Content Card */}
                <div className={`w-full md:w-1/2 ml-12 md:ml-0 ${
                  index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                }`}>
                  <div className="bg-gradient-to-br from-red-500/10 to-red-900/5 backdrop-blur-sm rounded-2xl border border-red-500/20 shadow-lg hover:shadow-red-500/20 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                    <div className="aspect-video relative overflow-hidden">
                      <img 
                        src={event.image} 
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                      
                      {/* Icon */}
                      <div className="absolute top-4 left-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-red-600 to-red-700 rounded-xl flex items-center justify-center shadow-lg">
                          <event.icon className="w-6 h-6 text-white" />
                        </div>
                      </div>
                      
                      {/* Milestone Badge */}
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 bg-red-600/80 backdrop-blur-sm rounded-full text-white text-sm font-medium">
                          {event.milestone}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-red-400 font-semibold text-sm">{event.date}</span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-white mb-3">{event.title}</h3>
                      <p className="text-gray-300 leading-relaxed">{event.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-br from-red-500/10 to-red-900/5 backdrop-blur-sm rounded-2xl p-8 border border-red-500/20 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">The Story Continues</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              From a small coastal city in India to creating games that move players emotionally - 
              our journey is just beginning. Every milestone brings us closer to our vision of 
              narrative-driven experiences that blur the line between storytelling and gameplay.
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-500/25">
              Follow Our Journey
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Works;