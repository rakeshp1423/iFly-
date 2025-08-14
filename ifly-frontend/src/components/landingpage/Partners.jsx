import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, PlaneTakeoff } from 'lucide-react';

// --- DATA FOR AIRLINE PARTNERS (with background images) ---
const partners = [
  {
    name: 'IndiGo',
    logo: 'https://i.pinimg.com/1200x/ee/71/9c/ee719cde068a54f859ef754472431705.jpg',
    description: 'Known for its low fares and punctuality, IndiGo is India\'s largest passenger airline with an extensive domestic network.',
    headquarters: 'Gurugram, India',
    fleetSize: '300+',
    bgImage: 'https://i.pinimg.com/1200x/c4/aa/ba/c4aaba586f6ef30c5fddcf45d01a9bb3.jpg',
  },
  {
    name: 'Air India',
    logo: 'https://i.pinimg.com/1200x/5f/9b/e5/5f9be5876eda5d373d7f91a8faf5e659.jpg',
    description: 'As the flag carrier, Air India offers a full-service experience with a vast network of international and domestic routes.',
    headquarters: 'New Delhi, India',
    fleetSize: '120+',
    bgImage: 'https://i.pinimg.com/1200x/04/16/59/0416593fe3a44800dad31d3f380813f8.jpg',
  },
  {
    name: 'Vistara',
    logo: 'https://i.pinimg.com/736x/6b/d3/8c/6bd38cd030c054f5ea2c5d16974d7fbb.jpg',
    description: 'A joint venture of Tata & Singapore Airlines, Vistara is praised for its premium cabin experience and excellent service.',
    headquarters: 'Gurugram, India',
    fleetSize: '50+',
    bgImage: 'https://i.pinimg.com/1200x/96/47/5d/96475d4eb15e0a04b64d01cd306fae34.jpg',
  },
];

const SLIDE_DURATION = 6000; // 6 seconds per slide

// --- MAIN COMPONENT ---
const Partners = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Effect to automatically cycle through partners
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % partners.length);
    }, SLIDE_DURATION);

    return () => clearInterval(interval);
  }, []);

  const activePartner = partners[activeIndex];

  return (
    <section id="partners" className="py-20 lg:py-28 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Text Content & Logos */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Fly with the Best
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-lg">
              We've partnered with India's most trusted airlines to ensure you have a safe, comfortable, and reliable journey, every time.
            </p>
            
            <div className="mt-8 space-y-4">
              {partners.map((partner, index) => (
                <div
                  key={partner.name}
                  className={`relative p-4 rounded-lg transition-all duration-500 overflow-hidden ${
                    activeIndex === index ? 'bg-white shadow-lg' : 'bg-transparent'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <img src={partner.logo} alt={partner.name} className="h-8 object-contain flex-shrink-0" />
                    <p className={`font-semibold transition-colors duration-500 ${
                      activeIndex === index ? 'text-gray-800' : 'text-gray-500'
                    }`}>{partner.name}</p>
                  </div>
                  {/* Progress Bar for active item */}
                  {activeIndex === index && (
                    <motion.div
                      className="absolute bottom-0 left-0 h-1 bg-blue-500"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: SLIDE_DURATION / 1000, ease: 'linear' }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Animated Image & Details Card */}
          <div className="relative h-[450px] lg:h-[550px]">
            <AnimatePresence>
              <motion.div
                key={activeIndex}
                className="absolute inset-0 w-full h-full"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
              >
                <img src={activePartner.bgImage} alt={activePartner.name} className="w-full h-full object-cover rounded-2xl shadow-xl" />
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-6 left-6 right-6">
               <AnimatePresence mode="wait">
                 <motion.div
                    key={activeIndex}
                    className="bg-white/70 backdrop-blur-md rounded-xl p-6 border border-white/50 shadow-2xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.6, ease: 'easeInOut' }}
                 >
                    <p className="text-gray-700 font-medium">{activePartner.description}</p>
                    <div className="mt-5 grid grid-cols-2 gap-4 text-sm border-t border-gray-900/10 pt-5">
                      <div className="flex items-center gap-3">
                        <Building2 size={20} className="text-blue-600 flex-shrink-0" />
                        <div>
                          <p className="font-semibold text-gray-800">Headquarters</p>
                          <p className="text-gray-500">{activePartner.headquarters}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <PlaneTakeoff size={20} className="text-blue-600 flex-shrink-0" />
                        <div>
                          <p className="font-semibold text-gray-800">Fleet Size</p>
                          <p className="text-gray-500">{activePartner.fleetSize}</p>
                        </div>
                      </div>
                    </div>
                 </motion.div>
               </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
