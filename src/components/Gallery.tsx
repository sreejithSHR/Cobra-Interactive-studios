import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      src: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=600', 
      title: 'Nullway - Highway Concept',
      category: 'Environment Art'
    },
    {
      src: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Character Development',
      category: 'Narrative Design'
    },
    {
      src: 'https://images.pexels.com/photos/586063/pexels-photo-586063.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Cyber-Noir Atmosphere',
      category: 'Visual Style'
    },
    {
      src: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Racing Cinematics',
      category: 'Gameplay'
    },
    {
      src: 'https://images.pexels.com/photos/1742370/pexels-photo-1742370.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Story Moments',
      category: 'Cinematic'
    },
    {
      src: 'https://images.pexels.com/photos/1591056/pexels-photo-1591056.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Desert Highway',
      category: 'Environment Art'
    },
    {
      src: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Vehicle Design',
      category: 'Concept Art'
    },
    {
      src: 'https://images.pexels.com/photos/1591061/pexels-photo-1591061.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Emotional Storytelling',
      category: 'Narrative'
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-gradient-to-br from-red-950/20 via-black to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-red-500 to-red-300 bg-clip-text text-transparent">
              Creative Gallery
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A visual journey through our creative process, featuring concept art from Nullway and behind-the-scenes development content.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className={`group relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-br from-red-500/10 to-red-900/5 backdrop-blur-sm border border-red-500/20 shadow-lg hover:shadow-red-500/20 transition-all duration-300 hover:-translate-y-1 cursor-pointer ${
                index === 0 ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2' : 
                index === 3 ? 'sm:col-span-2 lg:col-span-1' : 
                index === 6 ? 'lg:col-span-2 xl:col-span-1' : ''
              }`}
              onClick={() => setSelectedImage(image.src)}
            >
              <div className={`relative overflow-hidden ${
                index === 0 ? 'aspect-video' : 'aspect-square'
              }`}>
                <img 
                  src={image.src} 
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Content */}
                <div className="absolute inset-0 p-3 sm:p-4 flex flex-col justify-between">
                  <div className="flex justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="p-2 bg-black/50 backdrop-blur-sm rounded-full">
                      <ZoomIn className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="px-2 py-1 sm:px-3 bg-red-600/80 backdrop-blur-sm rounded-full text-white text-xs sm:text-sm font-medium">
                      {image.category}
                    </span>
                    <h4 className="text-white font-semibold mt-2 text-sm sm:text-base">{image.title}</h4>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
            <div className="relative max-w-4xl max-h-full" onClick={(e) => e.stopPropagation()}>
              <button 
                className="absolute -top-12 right-0 sm:-top-16 sm:-right-4 p-2 bg-red-600 hover:bg-red-700 rounded-full transition-colors z-10"
                onClick={() => setSelectedImage(null)}
              >
                <X className="w-6 h-6 text-white" />
              </button>
              <img 
                src={selectedImage} 
                alt="Gallery Image"
                className="w-full h-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;