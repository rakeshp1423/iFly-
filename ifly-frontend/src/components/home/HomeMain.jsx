import React from 'react';
import { motion } from 'framer-motion';
import { Plane, Calendar, Bell, ArrowRight, MapPin, Search, PlaneTakeoff, PlaneLanding, Star, Briefcase, CheckCircle } from 'lucide-react';

// --- MOCK DATA ---
const user = {
  name: 'John',
  tier: 'iFly Silver',
  miles: 4520,
  nextTierMiles: 10000,
};

const upcomingFlight = {
  flightNo: 'AI 131',
  airline: 'Air India',
  from: { code: 'BOM', city: 'Mumbai' },
  to: { code: 'LHR', city: 'London' },
  date: 'Aug 28, 2025',
  time: '14:00',
  gate: 'B7',
  seat: '14A',
  status: 'Checked-in', // Can be 'Confirmed', 'Checked-in', 'Boarding'
};

const recentSearches = [
    { from: 'DEL', to: 'GOI' },
    { from: 'BLR', to: 'CCU' },
];

const exclusiveDeals = [
    { destination: 'Goa', price: '4,999', image: 'https://images.unsplash.com/photo-1560179406-4f35a154b5a2?q=80&w=1887&auto=format&fit=crop' },
    { destination: 'Kerala', price: '6,499', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1935&auto=format&fit=crop' },
];

const quickActions = [
    { name: 'Web Check-in', icon: CheckCircle },
    { name: 'Add Baggage', icon: Briefcase },
    { name: 'My Bookings', icon: Calendar },
    { name: 'Flight Status', icon: MapPin },
];

// --- MAIN COMPONENT ---
const HomeMain = () => {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };
  
  const flightStatus = ['Confirmed', 'Checked-in', 'Boarding'];
  const currentStatusIndex = flightStatus.indexOf(upcomingFlight.status);

  return (
    <div className="bg-gray-50 min-h-screen pt-24">
      <main className="max-w-screen-xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-gray-800">Welcome back, {user.name}!</h1>
          <p className="mt-1 text-lg text-gray-600">Your personal travel dashboard.</p>
        </motion.div>

        <motion.div 
            className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
          {/* Main Content Column */}
          <div className="lg:col-span-2 xl:col-span-3 space-y-8">
            {/* Upcoming Flight Card */}
            <motion.div variants={itemVariants} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b pb-4">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">Upcoming Trip</p>
                        <p className="text-3xl font-bold text-gray-800 mt-1">{upcomingFlight.from.city} → {upcomingFlight.to.city}</p>
                    </div>
                    <div className="text-left sm:text-right mt-2 sm:mt-0">
                        <p className="font-semibold text-gray-700">{upcomingFlight.airline} {upcomingFlight.flightNo}</p>
                        <p className="text-gray-500">{upcomingFlight.date}</p>
                    </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                    <div><p className="text-sm text-gray-500">Departure</p><p className="font-bold text-lg">{upcomingFlight.time}</p></div>
                    <div><p className="text-sm text-gray-500">Gate</p><p className="font-bold text-lg">{upcomingFlight.gate}</p></div>
                    <div><p className="text-sm text-gray-500">Seat</p><p className="font-bold text-lg">{upcomingFlight.seat}</p></div>
                    <a href="#bookings" className="group flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                        View E-Ticket <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </a>
                </div>
                {/* Flight Status Timeline */}
                <div className="mt-6">
                    <div className="flex justify-between">
                        {flightStatus.map((status, index) => (
                            <div key={status} className={`text-center text-sm font-medium ${index <= currentStatusIndex ? 'text-blue-600' : 'text-gray-400'}`}>
                                {status}
                            </div>
                        ))}
                    </div>
                    <div className="relative mt-2">
                        <div className="h-1 bg-gray-200 rounded-full"></div>
                        <div className="absolute top-0 left-0 h-1 bg-blue-600 rounded-full" style={{ width: `${(currentStatusIndex / (flightStatus.length - 1)) * 100}%` }}></div>
                    </div>
                </div>
            </motion.div>

            {/* Flight Search & Recent Searches */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <motion.div variants={itemVariants} className="bg-white shadow-lg p-6 rounded-2xl border border-gray-200">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Book Your Next Flight</h2>
                    <form className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <input type="text" placeholder="From" className="w-full p-3 border border-gray-300 rounded-lg" />
                            <input type="text" placeholder="To" className="w-full p-3 border border-gray-300 rounded-lg" />
                        </div>
                        <input type="date" className="w-full p-3 border border-gray-300 rounded-lg" />
                        <button className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700">Search Flights</button>
                    </form>
                </motion.div>
                <motion.div variants={itemVariants} className="bg-white shadow-lg p-6 rounded-2xl border border-gray-200">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Searches</h2>
                    <div className="space-y-3">
                        {recentSearches.map((search, i) => (
                            <a key={i} href="#" className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-100 transition-colors">
                                <div className="flex items-center gap-3 font-semibold">
                                    <span>{search.from}</span> <ArrowRight size={16} className="text-gray-400" /> <span>{search.to}</span>
                                </div>
                                <span className="text-sm text-blue-600 font-semibold">Search Again</span>
                            </a>
                        ))}
                    </div>
                </motion.div>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="lg:col-span-1 xl:col-span-1 space-y-8">
            <motion.div variants={itemVariants} className="bg-white shadow-lg p-6 rounded-2xl border border-gray-200">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Loyalty Status</h2>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-full"><Star size={24} className="text-blue-600" /></div>
                <div>
                    <p className="font-bold text-lg text-blue-600">{user.tier}</p>
                    <p className="text-sm text-gray-500">{user.miles.toLocaleString()} Miles</p>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm text-gray-600 mb-1">Progress to iFly Gold</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{width: `${(user.miles / user.nextTierMiles) * 100}%`}}></div>
                </div>
                <p className="text-xs text-gray-500 text-right mt-1">{user.nextTierMiles.toLocaleString()} miles</p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white shadow-lg p-6 rounded-2xl border border-gray-200">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Exclusive Deals for You</h2>
                <div className="space-y-4">
                    {exclusiveDeals.map(deal => (
                        <a href="#" key={deal.destination} className="block group relative rounded-lg overflow-hidden h-24">
                            <img src={deal.image} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black/50 flex items-end p-3">
                                <div>
                                    <p className="font-bold text-white text-lg">{deal.destination}</p>
                                    <p className="text-sm text-gray-200">From ₹{deal.price}</p>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </motion.div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default HomeMain;
