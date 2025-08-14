import React from 'react';
import { motion } from 'framer-motion';
import { Award, ArrowRight, ShieldCheck, Percent, Coffee } from 'lucide-react';

// --- DATA FOR MEMBERSHIP BENEFITS ---
const benefits = [
  {
    icon: Award,
    title: 'Earn & Redeem Miles',
    description: 'Collect miles on every flight and redeem them for discounts, upgrades, and more.',
  },
  {
    icon: Percent,
    title: 'Exclusive Member Fares',
    description: 'Access special pricing and deals on flights that are not available to the public.',
  },
  {
    icon: Coffee,
    title: 'Priority & Lounge Access',
    description: 'Enjoy priority check-in, boarding, and access to premium airport lounges.',
  },
];

// --- MAIN COMPONENT ---
const Membership = () => {
  return (
    <section id="membership" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image */}
          <motion.div 
            className="relative h-96 lg:h-[500px] rounded-2xl shadow-xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <img 
              src="https://i.pinimg.com/1200x/25/59/a4/2559a4792a1ec9bbf048906530f7b342.jpg" 
              alt="Airport lounge"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Right Column: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Join the iFly Club
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Elevate your travel experience by becoming a part of our exclusive loyalty program. The iFly Club is designed to reward you every step of the way, from booking to boarding.
            </p>
            
            {/* Benefits List */}
            <ul className="mt-8 space-y-6">
              {benefits.map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
                    <p className="text-gray-600 mt-1">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Call to Action Button */}
            <div className="mt-10">
                <button className="group inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-md">
                    Explore Membership
                    <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" size={20} />
                </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Membership;
