import React from 'react';
import { motion } from 'framer-motion';
import { BadgePercent, Headset, Receipt, MailCheck, ShieldCheck } from 'lucide-react';

// --- DATA FOR THE FEATURES ---
// Expanded with more relevant points and icons for a richer display.
const features = [
  {
    icon: BadgePercent,
    title: 'Best Price Guarantee',
    desc: 'We scour thousands of fares to ensure you always get the absolute best deal on your flight.',
  },
  {
    icon: Headset,
    title: '24/7 Customer Support',
    desc: 'Our dedicated support team is available around the clock to assist you with any questions or issues.',
  },
  {
    icon: Receipt,
    title: 'Transparent Pricing',
    desc: 'No hidden fees, no surprise charges. The price you see is the price you pay. Period.',
  },
  {
    icon: MailCheck,
    title: 'Instant E-Ticket Delivery',
    desc: 'Your flight tickets are confirmed and delivered to your inbox the moment you book.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure & Safe Payments',
    desc: 'We use industry-leading encryption to protect your payment information and ensure privacy.',
  },
];

// --- FRAMER MOTION VARIANTS ---
// Defines the animation for the container and its children (the feature cards).
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2, // Each child will animate 0.2s after the previous one.
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 50 }, // Start invisible and 50px to the right.
  visible: { 
    opacity: 1, 
    x: 0,     // Animate to fully visible and its original position.
    transition: {
      duration: 0.5,
      ease: "easeOut",
    }
  },
};


// --- MAIN COMPONENT ---
const WhyChooseUs = () => {
  return (
    <section id="why-choose-us" className="py-20 lg:py-28 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image */}
          <motion.div 
            className="relative h-80 lg:h-full rounded-2xl shadow-xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <img 
              src="https://i.pinimg.com/736x/dc/4f/7e/dc4f7e18ba2d1f68127f5422fb31a0f4.jpg" 
              alt="Happy traveler looking out an airplane window"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </motion.div>

          {/* Right Column: Features */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Fly with Confidence, Fly with iFly
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              We're more than just a booking site. We're your dedicated travel partner, committed to making your journey seamless from start to finish.
            </p>
            
            {/* Animated Feature List */}
            <motion.ul 
              className="space-y-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }} // Animation triggers when 20% of the list is visible
            >
              {features.map((item, idx) => (
                <motion.li key={idx} className="flex items-start gap-4" variants={itemVariants}>
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
                    <p className="text-gray-600 mt-1">{item.desc}</p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
