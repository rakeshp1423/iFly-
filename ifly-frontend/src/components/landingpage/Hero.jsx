import React, { useState } from 'react';
import { PlaneTakeoff, PlaneLanding, Calendar, Search, X, Code, Heart } from 'lucide-react';

// --- MODAL COMPONENT ---
const SearchModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-[100] flex justify-center items-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md transform transition-all duration-300 scale-95 hover:scale-100 text-center p-8">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>
        
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Coming Soon!</h3>
        <p className="text-gray-600 mb-8">
          Sorry, we haven't reached there yet. We'll have these features soon. Stay tuned and connected!
        </p>
        
        <div className="flex justify-center gap-4">
          <a href="mailto:developer@example.com" className="group flex items-center gap-2 bg-gray-100 text-gray-700 font-semibold px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
            <Code size={18} />
            Contact Developer
          </a>
          <a href="#" className="group flex items-center gap-2 bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow">
            <Heart size={18} />
            Contribute
          </a>
        </div>
      </div>
    </div>
  );
};


// --- HERO COMPONENT ---
const Hero = () => {
  const [tripType, setTripType] = useState('round-trip');
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const videoSources = ['/hero.mp4', '/hero1.mp4', '/hero2.mp4', '/hero3.mp4'];

  const handleVideoEnd = () => {
    setCurrentVideoIndex((prevIndex) => (prevIndex + 1) % videoSources.length);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const TabButton = ({ type, label }) => (
    <button
      type="button"
      className={`py-2 px-6 font-medium transition-colors text-sm rounded-t-lg ${
        tripType === type
          ? 'bg-white text-blue-600'
          : 'bg-white/10 text-white hover:bg-white/20'
      }`}
      onClick={() => setTripType(type)}
    >
      {label}
    </button>
  );
  
  // Reusable component for vertical text
  const VerticalText = ({ children, position }) => (
    <div className={`hidden lg:flex items-center space-x-4 absolute top-1/2 -translate-y-1/2 ${position === 'left' ? 'left-8' : 'right-8'}`}>
        <div className="w-px h-24 bg-white/50"></div>
        <p className="text-white/80 text-sm uppercase" style={{ writingMode: 'vertical-rl' }}>
            {children}
        </p>
    </div>
  );

  return (
    <>
      <section id="hero" className="relative h-[90vh] md:h-screen bg-black">
        <div className="absolute inset-0 overflow-hidden">
          <video
            key={videoSources[currentVideoIndex]}
            className="w-full h-full object-cover"
            autoPlay
            muted
            playsInline
            onEnded={handleVideoEnd}
          >
            <source src={videoSources[currentVideoIndex]} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Vertical Side Text */}
        <VerticalText position="left">Seamless Travel Starts Here</VerticalText>
        <VerticalText position="right">Your Journey, Your Rules</VerticalText>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4 -mt-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg leading-tight">
            Adventure Awaits
          </h1>
          <p className="text-lg md:text-xl text-gray-200 drop-shadow-md max-w-2xl">
            Book your next journey with iFly and discover a world of possibilities.
          </p>
        </div>

        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[90%] max-w-5xl z-20">
          <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-2xl p-2">
            <div className="flex">
              <TabButton type="round-trip" label="Round Trip" />
              <TabButton type="one-way" label="One Way" />
            </div>
            <div className="bg-white rounded-b-lg rounded-r-lg p-4 md:p-6">
              <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
                <div className="relative lg:col-span-1">
                  <label htmlFor="from" className="text-gray-600 text-sm font-semibold mb-1 block">From</label>
                  <PlaneTakeoff className="absolute left-3 top-9 h-5 w-5 text-gray-400" />
                  <input type="text" id="from" placeholder="Departure City" className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                </div>
                <div className="relative lg:col-span-1">
                  <label htmlFor="to" className="text-gray-600 text-sm font-semibold mb-1 block">To</label>
                  <PlaneLanding className="absolute left-3 top-9 h-5 w-5 text-gray-400" />
                  <input type="text" id="to" placeholder="Arrival City" className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                </div>
                <div className="relative grid grid-cols-2 gap-2 lg:col-span-2">
                  <div>
                    <label htmlFor="depart" className="text-gray-600 text-sm font-semibold mb-1 block">Depart</label>
                    <input type="date" id="depart" className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 appearance-none" />
                  </div>
                  <div className={`transition-opacity duration-300 ${tripType === 'one-way' ? 'opacity-40' : 'opacity-100'}`}>
                    <label htmlFor="return" className="text-gray-600 text-sm font-semibold mb-1 block">Return</label>
                    <input type="date" id="return" disabled={tripType === 'one-way'} className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 appearance-none disabled:cursor-not-allowed" />
                  </div>
                </div>
                <button type="submit" className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg lg:col-span-1 h-[46px]">
                  <Search className="h-5 w-5" />
                  <span>Search</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Render the modal */}
      <SearchModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default Hero;
