import React, { useState, useEffect } from 'react';
import { Ticket, ArrowRight } from 'lucide-react';

// --- COUNTDOWN TIMER COMPONENT ---
const CountdownTimer = () => {
  // Set the target date for the offer to end. 
  // Here, it's set to the end of the current month.
  const calculateTargetDate = () => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
  };

  const [targetDate] = useState(calculateTargetDate());
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      const difference = targetDate - new Date();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        // Offer has expired
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(timer);
      }
    }, 1000);

    // Cleanup interval on component unmount
    return () => clearInterval(timer);
  }, [targetDate]);

  const TimeBlock = ({ value, label }) => (
    <div className="flex flex-col items-center">
      <span className="text-3xl md:text-4xl font-bold text-white bg-white/20 rounded-lg px-3 py-2">
        {String(value).padStart(2, '0')}
      </span>
      <span className="text-xs md:text-sm mt-1 text-gray-200 uppercase">{label}</span>
    </div>
  );

  return (
    <div className="flex justify-center gap-3 md:gap-4 my-6">
      <TimeBlock value={timeLeft.days || 0} label="Days" />
      <TimeBlock value={timeLeft.hours || 0} label="Hours" />
      <TimeBlock value={timeLeft.minutes || 0} label="Minutes" />
      <TimeBlock value={timeLeft.seconds || 0} label="Seconds" />
    </div>
  );
};


// --- MAIN SPECIAL OFFER COMPONENT ---
const SpecialOffer = () => {
  return (
    <section 
      id="special-offer" 
      className="py-20 md:py-24 bg-cover bg-center relative"
      style={{
        backgroundImage: "linear-gradient(rgba(37, 99, 235, 0.85), rgba(59, 130, 246, 0.85)), url('https://images.unsplash.com/photo-1530789253388-582c481c54b0?q=80&w=2070&auto=format&fit=crop')"
      }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        {/* Section Icon */}
        <div className="flex justify-center mb-4">
            <div className="bg-white/20 p-3 rounded-full">
                <Ticket size={32} />
            </div>
        </div>
        
        {/* Section Header */}
        <h2 className="text-3xl md:text-4xl font-bold mb-3 drop-shadow-md">
          Your Dream Getaway Awaits
        </h2>
        <p className="max-w-2xl mx-auto text-lg text-gray-200 drop-shadow">
          Don't miss out! For a limited time, save up to <span className="font-bold text-white">30% on all domestic flights</span>. 
          This exclusive offer ends soon.
        </p>

        {/* Countdown Timer */}
        <CountdownTimer />

        {/* Call to Action Button */}
        <button className="group mt-4 bg-white text-blue-600 px-8 py-3 rounded-full font-bold text-lg shadow-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 ease-in-out">
          <span className="flex items-center gap-2">
            Grab the Deal
            <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" size={20} />
          </span>
        </button>
      </div>
    </section>
  );
};

export default SpecialOffer;
