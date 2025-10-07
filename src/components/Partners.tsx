import React from 'react';

const Partners = () => {
  const partners = [
    { name: 'Aurora Studios', logo: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=200&h=100' },
    { name: 'Vertex Core', logo: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=200&h=100' },
    { name: 'Luma Arts', logo: 'https://images.pexels.com/photos/1591056/pexels-photo-1591056.jpeg?auto=compress&cs=tinysrgb&w=200&h=100' },
    { name: 'Envidox Solutions', logo: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=200&h=100' },
    { name: 'Steam', logo: 'https://images.pexels.com/photos/1742370/pexels-photo-1742370.jpeg?auto=compress&cs=tinysrgb&w=200&h=100' },
    { name: 'Itch.io', logo: 'https://images.pexels.com/photos/586063/pexels-photo-586063.jpeg?auto=compress&cs=tinysrgb&w=200&h=100' }
  ];

  return (
    <section id="partners" className="py-24 bg-gradient-to-br from-black via-red-950/10 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-red-500 to-red-300 bg-clip-text text-transparent">
              Building Worlds, Together
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Cobra Interactive collaborates with creative studios, tech partners, and narrative specialists to expand our storytelling universe.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {partners.map((partner, index) => (
            <div 
              key={index}
              className="group bg-gradient-to-br from-red-500/5 to-red-900/5 backdrop-blur-sm rounded-2xl p-6 border border-red-500/10 shadow-lg hover:shadow-red-500/20 transition-all duration-300 hover:-translate-y-1 flex items-center justify-center"
            >
              <div className="aspect-video w-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg overflow-hidden opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                <img 
                  src={partner.logo} 
                  alt={partner.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-br from-red-500/10 to-red-900/5 backdrop-blur-sm rounded-2xl p-8 border border-red-500/20 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">Let's Collaborate</h3>
            <p className="text-gray-300 mb-6">
              From animation pipelines to sound design and publishing, our partners help us deliver unforgettable player experiences.
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-500/25">
              Partner With Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;