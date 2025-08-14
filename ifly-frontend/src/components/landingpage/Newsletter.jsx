import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';

// --- MAIN COMPONENT ---
const Newsletter = () => {
  return (
    <section id="newsletter" className="py-20 lg:py-24 bg-white">
      <motion.div 
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* Section Header */}
        <div className="flex justify-center mb-4">
          <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
            <Mail size={28} />
          </div>
        </div>
        
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Get Flight Deals in Your Inbox
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Join our newsletter to receive exclusive offers, travel inspiration, and the latest news straight to you. No spam, just flights.
        </p>

        {/* Newsletter Form */}
        <form 
          className="mt-10 max-w-xl mx-auto"
          onSubmit={(e) => e.preventDefault()} // Prevents default form submission
        >
          <div className="relative">
            {/* Email Icon */}
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Mail className="text-gray-400" size={20} />
            </div>
            
            {/* Email Input */}
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="w-full text-lg pl-12 pr-36 py-4 border-2 border-gray-200 rounded-full focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-300"
              required
            />
            
            {/* Subscribe Button */}
            <button 
              type="submit"
              className="group absolute inset-y-0 right-0 my-1.5 mr-1.5 flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-2 rounded-full hover:bg-blue-700 transition-all duration-300 transform hover:scale-105"
            >
              <span>Subscribe</span>
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1 hidden sm:inline" size={20} />
            </button>
          </div>
        </form>
        
      </motion.div>
    </section>
  );
};

export default Newsletter;
