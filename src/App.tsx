import { useState, useEffect, } from 'react';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Mail,
  ArrowRight,
  
  Users,
  Award,
  Clock,
  MapPin,
  ZoomIn,
  X
} from 'lucide-react';
import FloatingNavbar from './components/navbar';


function App() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
 
  const [activeTeamMember, setActiveTeamMember] = useState(0);

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  

 const galleryImages = [
  {
    title: "Environment Design",
    description: "Dusty desert landscapes at golden hour",
    image: "/environment.png"
  },
  {
    title: "Character Concept",
    description: "Racing through emotion and velocity",
    image: "/poster.png"
  },
  {
    title: "In-Engine Render",
    description: "Real-time cinematic racing sequences",
    image: "/animation.png"
  },
  {
    title: "Vehicle Design",
    description: "Every car tells a story",
    image: "/HighresScreenshot00034.png"
  }

];

const galleryImages2 = [
    {
      image: "/HighresScreenshot00006.png", 
      title: 'Nullway - Highway Concept',
      category: 'Environment Art'
    },
    {
      image: "/HighresScreenshot00034.png",
      title: 'Character Development',
      category: 'Narrative Design'
    },
    {
      image: "/HighresScreenshot00007.png",
      title: 'Cyber-Noir Atmosphere',
      category: 'Visual Style'
    },
    {
      image: "/HighresScreenshot00007.png",
      title: 'Racing Cinematics',
      category: 'Gameplay'
    },
    {
      image: "/HighresScreenshot00023.png",
      title: 'Story Moments',
      category: 'Cinematic'
    },
    
  ];


  const partners = [
    { name: "Unreal Engine", logo: "⚡" },
    { name: "Unity", logo: "🔄" },
    { name: "Dolby Atmos", logo: "🎧" },
    { name: "NVIDIA", logo: "💚" },
    { name: "Epic Games", logo: "🎮" },
    { name: "Wwise Audio", logo: "🎵" }
  ];

  const teamMembers = [
    { 
      name: "Sharath", 
      role: "Founder & CEO",
      bio: "Former lead at Many game studios, specializing in narrative-driven experiences.",
      image: "https://media.licdn.com/dms/image/v2/D5622AQHiw6oobevJ4A/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1699525773844?e=1762992000&v=beta&t=l0BwRocjOe2_GfwVOnuUVjgw6JCO8A_h3ThfUHAS-Jw"
    },
    { 
      name: "Hideo Kojima", 
      role: "Lead Game Designer",
      bio: "Award-winning writer with 10+ years in interactive storytelling.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCuVxmLmo5ckWRUG3iYpfHyTcqjjSmBXKvGw&s"
    },
    { 
      name: "Shigeru Miyamoto", 
      role: "Technical Director",
      bio: "Engine architect with expertise in real-time graphics and performance optimization.",
      image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTffpe4-O8qmzCOKYfNI1iHqCdvcEDYy12rU62XM2fF9eIypaqy"
    },
    { 
      name: "Gabe Newell", 
      role: "Lead Production Manager",
      bio: "Concept artist and art director with a passion for immersive world-building.",
      image: "https://imageio.forbes.com/specials-images/imageserve/5d8aeadb6de3150009a507c4/0x0.jpg?format=jpg&crop=1046,1046,x297,y45,safe&height=416&width=416&fit=bounds"
    }
  ];

  const stats = [
    { value: "8+", label: "Years Experience", icon: <Clock className="w-6 h-6" /> },
    { value: "15+", label: "Projects Shipped", icon: <Award className="w-6 h-6" /> },
    { value: "50+", label: "Team Members", icon: <Users className="w-6 h-6" /> },
    { value: "Global", label: "Remote Studio", icon: <MapPin className="w-6 h-6" /> }
  ];

  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlaying, galleryImages.length]);

  useEffect(() => {
    const teamInterval = setInterval(() => {
      setActiveTeamMember((prev) => (prev + 1) % teamMembers.length);
    }, 5000);
    return () => clearInterval(teamInterval);
  }, [teamMembers.length]);

  const nextImage = () => {
    setIsAutoPlaying(false);
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setIsAutoPlaying(false);
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  
  

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <FloatingNavbar />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="\hero.png"
            alt="Desert racing sunset"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black opacity-95 z-10"></div>

        {/* Animated background particles */}
        <div className="absolute inset-0 z-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-900/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-800/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-20 text-center px-6 max-w-6xl">
          
         

          <h1 className="text-7xl md:text-8xl font-bold mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-silver-400 via-red-500 to-silver-400 bg-clip-text text-transparent">
              COBRA INTERACTIVE
            </span>
          </h1>

          <p className="text-4xl  md:text-5xl font-bold mb-4 text-red-500/90">
            Where Stories Drive the Race
          </p>

          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Cobra Interactive crafts story-driven experiences that connect through heart and adrenaline.
          </p>

          <button className="group relative px-10 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold rounded-sm transition-all duration-300 transform hover:scale-105 shadow-lg shadow-red-900/50">
            <span className="flex items-center gap-2">
              Explore Our Worlds
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-red-500 rounded-full"></div>
          </div>
        </div>
      </section>

      

      {/* About Section */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1552422535-c45813c61732?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            alt="Creative workspace"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black z-0"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-900/30 border border-red-700/50 rounded-full mb-6 text-sm font-medium text-red-300">
                  About Our Studio
                </div>
                <h2 className="text-5xl md:text-6xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-gray-200 via-red-500 to-gray-200 bg-clip-text text-transparent">
                    Crafting Worlds That Feel Alive
                  </span>
                </h2>
              </div>
              
              <div className="h-1 w-24 bg-gradient-to-r from-red-600 to-transparent"></div>
              
              <p className="text-xl text-gray-400 leading-relaxed">
                Cobra Interactive is a premium indie studio dedicated to crafting deeply emotional, 
                story-driven experiences that rival AAA production values. Our team of industry veterans 
                brings years of experience from top studios, united by a passion for innovative storytelling 
                and technical excellence.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="space-y-2">
                  <h4 className="text-red-500 font-semibold">Our Focus</h4>
                  <ul className="text-gray-400 space-y-1">
                    <li>• Narrative Design</li>
                    <li>• Real-time Graphics</li>
                    <li>• Audio Excellence</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="text-red-500 font-semibold">Our Promise</h4>
                  <ul className="text-gray-400 space-y-1">
                    <li>• Quality First</li>
                    <li>• Player-Focused</li>
                    <li>• Innovation Driven</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-zinc-900 to-black border border-red-900/30 rounded-sm overflow-hidden shadow-2xl shadow-red-900/20">
                <img
                  src="\about.png"
                  alt="Behind-the-scenes concept art"
                  className="w-full h-full object-cover opacity-60"
                />
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-red-900/20 rounded-full blur-xl"></div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-red-800/10 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 bg-gradient-to-b from-black to-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 mx-auto mb-4 bg-red-900/20 rounded-full flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Game - Nullway */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="\poster.png"
            alt="High-speed racing"
            className="w-full h-full object-cover opacity-15"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black z-0"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/10 via-transparent to-red-950/10 z-0"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-900/30 border border-red-700/50 rounded-full mb-6 text-sm font-medium text-red-300">
              Featured Project
            </div>
            <h2 className="text-6xl md:text-7xl font-black mb-6">
              <span className="bg-gradient-to-r from-red-500 via-red-600 to-red-500 bg-clip-text text-transparent">
                NULLWAY
              </span>
            </h2>
            <p className="text-3xl text-gray-300 font-light max-w-4xl mx-auto">
              A narrative racing experience where every corner tells a story, and every finish line changes everything.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="relative aspect-auto bg-gradient-to-br from-zinc-900 to-black border border-red-900/30 rounded-sm overflow-hidden shadow-2xl shadow-red-900/30 group">
              <img
                src="\poster.png"
                alt="Nullway racing game"
                className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-500"
              />
              
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <p className="text-xl text-gray-400 leading-relaxed">
                Nullway redefines the racing genre by blending high-speed competition with deep, 
                character-driven narratives. Set in a world where racing is more than sport—it's survival—every decision 
                shapes your story and the world around you.
              </p>

              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-red-500">Innovative Features</h3>
                {[
                  'Dynamic narrative that evolves with every race',
                  'Procedural weather and time-of-day systems',
                  'Advanced vehicle customization and tuning',
                  'Cinematic presentation with full motion capture',
                  'Original orchestral score by award-winning composers'
                ].map((feature, index) => (
                  <div key={index} className="flex items-start gap-4 group">
                    <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center mt-0.5 group-hover:scale-125 transition-transform">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <p className="text-lg text-gray-300 group-hover:text-white transition-colors flex-1">{feature}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <div className="px-4 py-2 bg-red-900/30 border border-red-700/50 rounded-full text-sm text-red-300">
                  Unreal Engine 5
                </div>
                <div className="px-4 py-2 bg-red-900/30 border border-red-700/50 rounded-full text-sm text-red-300">
                  Ray Tracing
                </div>
                <div className="px-4 py-2 bg-red-900/30 border border-red-700/50 rounded-full text-sm text-red-300">
                  Metahuman Creator
                </div>
              </div>
            </div>
          </div>

          {/* Technology Showcase */}
          <div className="bg-gradient-to-r from-zinc-900 to-black border border-red-900/30 rounded-3xl p-12">
            <h3 className="text-3xl font-bold text-center mb-12">Built with Cutting-Edge Technology</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { name: "Unreal Engine 5", desc: "Next-gen rendering" },
                { name: "NVIDIA DLSS", desc: "AI-powered graphics" },
                { name: "MetaHuman", desc: "Digital humans" },
                { name: "Wwise Audio", desc: "Immersive sound" }
              ].map((tech, index) => (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 mx-auto mb-4 bg-red-900/20 rounded-lg flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform">
                    <div className="text-2xl">⚡</div>
                  </div>
                  <h4 className="font-semibold text-white mb-2">{tech.name}</h4>
                  <p className="text-sm text-gray-400">{tech.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Gallery Section */}
      <section className="py-32 px-6 bg-gradient-to-b from-zinc-950 to-black overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-900/30 border border-red-700/50 rounded-full mb-6 text-sm font-medium text-red-300">
              Art & Vision
            </div>
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              Our World in Motion
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              From concept to final polish, every frame tells a story of passion and precision.
            </p>
          </div>

          <div className="relative h-[700px] flex items-center justify-center perspective-[2000px]">
            <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
              {galleryImages.map((image, index) => {
                const angle = (360 / galleryImages.length) * index;
                const currentAngle = (360 / galleryImages.length) * currentImageIndex;
                const rotation = angle - currentAngle;
                const isActive = index === currentImageIndex;
                const distance = isActive ? 600 : 800;
                
                return (
                  <div
                    key={index}
                    className="absolute left-1/2 top-1/2 w-[700px] h-[500px] -ml-[350px] -mt-[250px] transition-all duration-1000 ease-out cursor-pointer"
                    style={{
                      transform: `rotateY(${rotation}deg) translateZ(${distance}px)`,
                      transformStyle: 'preserve-3d',
                      opacity: isActive ? 1 : 0.4,
                      filter: isActive ? 'none' : 'blur(2px)',
                      pointerEvents: isActive ? 'auto' : 'none'
                    }}
                    onClick={() => setCurrentImageIndex(index)}
                  >
                    <div className={`w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg overflow-hidden shadow-2xl border-2 ${
                      isActive ? 'border-red-500 shadow-red-900/50' : 'border-gray-700'
                    } transition-all duration-300`}>
                      <div className="relative w-full h-full">
                        <img
                          src={image.image}
                          alt={image.title}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                        
                        <div className="absolute inset-0 flex flex-col items-center justify-end p-8 text-center">
                          <h3 className="text-3xl font-bold text-white mb-3">{image.title}</h3>
                          <p className="text-lg text-gray-300">{image.description}</p>
                          
                          {isActive && (
                            <div className="absolute top-8 right-8 w-12 h-12 bg-red-600 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                              <Play className="w-5 h-5 text-white ml-0.5" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Navigation */}
            <button
              onClick={prevImage}
              className="absolute left-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-black/50 hover:bg-red-600/50 border border-gray-700 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 z-20 backdrop-blur-sm"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-black/50 hover:bg-red-600/50 border border-gray-700 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 z-20 backdrop-blur-sm"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            {/* Play/Pause */}
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="absolute top-8 left-1/2 -translate-x-1/2 w-12 h-12 bg-black/50 border border-gray-700 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 z-20 backdrop-blur-sm"
            >
              {isAutoPlaying ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-white ml-0.5" />}
            </button>

            {/* Dots Navigation */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
              {galleryImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    index === currentImageIndex
                      ? 'bg-red-500 w-8 shadow-lg shadow-red-500/50'
                      : 'bg-gray-600 w-3 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      
      </section>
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
          {galleryImages2.map((image, index) => (
            <div 
              key={index}
              className={`group relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-br from-red-500/10 to-red-900/5 backdrop-blur-sm border border-red-500/20 shadow-lg hover:shadow-red-500/20 transition-all duration-300 hover:-translate-y-1 cursor-pointer ${
                index === 0 ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2' : 
                index === 3 ? 'sm:col-span-2 lg:col-span-1' : 
                index === 6 ? 'lg:col-span-2 xl:col-span-1' : ''
              }`}
              onClick={() => setSelectedImage(image.image)}
            >
              <div className={`relative overflow-hidden ${
                index === 0 ? 'aspect-auto' : 'aspect-square'
              }`}>
                <img 
                  src={image.image} 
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

      {/* Enhanced Team Section */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            alt="Team collaboration"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black z-0"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-900/30 border border-red-700/50 rounded-full mb-6 text-sm font-medium text-red-300">
              Our Team
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-200 via-red-500 to-gray-200 bg-clip-text text-transparent">
                Industry Veterans, Creative Visionaries
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
              Our team brings together decades of experience from leading AAA studios, united by a passion 
              for pushing the boundaries of interactive entertainment.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Team Member Spotlight */}
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-zinc-900 to-black border border-red-900/30 rounded-sm overflow-hidden shadow-2xl">
                <img
                  src={teamMembers[activeTeamMember].image}
                  alt={teamMembers[activeTeamMember].name}
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-3xl font-bold text-white mb-2">{teamMembers[activeTeamMember].name}</h3>
                  <p className="text-xl text-red-500 mb-4">{teamMembers[activeTeamMember].role}</p>
                  <p className="text-gray-300">{teamMembers[activeTeamMember].bio}</p>
                </div>
              </div>
              
              {/* Team navigation */}
              <div className="flex gap-4 mt-6 justify-center">
                {teamMembers.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTeamMember(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === activeTeamMember ? 'bg-red-500 scale-125' : 'bg-gray-600 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Team Grid */}
            <div className="grid grid-cols-2 gap-6">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className={`group relative bg-gradient-to-br from-zinc-900 to-black border rounded-sm p-6 transition-all duration-300 cursor-pointer overflow-hidden ${
                    index === activeTeamMember 
                      ? 'border-red-500 shadow-lg shadow-red-900/30 scale-105' 
                      : 'border-red-900/20 hover:border-red-600/50'
                  }`}
                  onClick={() => setActiveTeamMember(index)}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-red-900/0 to-red-900/0 group-hover:from-red-900/10 group-hover:to-transparent transition-all duration-300"></div>

                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-gradient-to-br from-red-900/30 to-red-900/10 rounded-full mb-4 flex items-center justify-center border border-red-900/30 group-hover:border-red-600/50 transition-all duration-300">
                      <div className="text-xl font-bold text-red-600">{member.name.charAt(0)}</div>
                    </div>

                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-red-400 transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-gray-500 group-hover:text-gray-400 transition-colors">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Partners Section */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80"
            alt="Technology partnership"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black z-0"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-200 via-red-500 to-gray-200 bg-clip-text text-transparent">
                Trusted by Industry Partners
              </span>
            </h2>
            <p className="text-xl text-gray-500 max-w-3xl mx-auto">
              We collaborate with the world's leading technology partners to deliver exceptional gaming experiences.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-zinc-900 to-black border border-red-900/20 rounded-sm p-8 flex items-center justify-center hover:border-red-600/50 transition-all duration-300 hover:shadow-lg hover:shadow-red-900/30 cursor-pointer h-32"
              >
                <div className="text-center">
                  <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
                    {partner.logo}
                  </div>
                  <p className="text-lg font-semibold text-gray-600 group-hover:text-red-500 transition-colors">
                    {partner.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      

      {/* Contact Section */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1569025690934-4c4c01d7e1e7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            alt="Connect with us"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="absolute inset-0 bg-black z-0"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/10 via-transparent to-transparent z-0"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-red-500 via-red-600 to-red-500 bg-clip-text text-transparent">
              Let's Create Together
            </span>
          </h2>

          <p className="text-xl text-gray-400 mb-12 leading-relaxed max-w-3xl mx-auto">
            Interested in collaborations, partnerships, or learning more about our studio? 
            We'd love to hear from you and explore how we can bring extraordinary experiences to life.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="group px-10 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold rounded-sm transition-all duration-300 transform hover:scale-105 shadow-lg shadow-red-900/50 flex items-center gap-3">
              <Mail className="w-5 h-5" />
              Start a Conversation
            </button>

            <div className="flex items-center gap-6 text-gray-400">
              <a
                href="mailto:hello@cobrainteractive.com"
                className="hover:text-red-500 transition-colors duration-300 flex items-center gap-2"
              >
                hello@cobrainteractive.com
              </a>
              <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
              <a
                href="#"
                className="hover:text-red-500 transition-colors duration-300"
              >
                Press Kit
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="relative py-16 px-6 bg-black border-t border-red-900/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                
                <span className="text-xl font-bold text-gray-400">Cobra Interactive</span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Crafting premium narrative-driven experiences that push the boundaries of interactive storytelling.
              </p>
            </div>

            {[
              {
                title: "Studio",
                links: ["Our Story", "Team", "Careers", "News"]
              },
              {
                title: "Projects",
                links: ["Nullway", "Archive", "Technology", "Showreel"]
              },
              {
                title: "Connect",
                links: ["Contact", "Newsletter", "LinkedIn", "Twitter"]
              }
            ].map((column, index) => (
              <div key={index} className="space-y-4">
                <h4 className="text-red-500 font-semibold text-lg">{column.title}</h4>
                <ul className="space-y-3">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a href="#" className="text-gray-600 hover:text-red-500 transition-colors duration-300 text-sm">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-red-900/20 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm">
              © 2025 Cobra Interactive. All rights reserved.
            </p>
            <div className="flex gap-6 text-gray-600 text-sm">
              <a href="#" className="hover:text-red-500 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-red-500 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-red-500 transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;