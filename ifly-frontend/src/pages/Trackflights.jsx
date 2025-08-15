import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plane, Map, Clock, ArrowRight, XCircle, Building, BaggageClaim, RadioTower } from 'lucide-react';

// --- EXPANDED MOCK DATA ---
const allFlights = {
  'AI101': { airline: 'Air India', flightNo: 'AI 101', status: 'Landed', from: { city: 'New York', code: 'JFK' }, to: { city: 'New Delhi', code: 'DEL' }, timing: { scheduledDeparture: '20:30, Aug 14', actualDeparture: '20:40, Aug 14', scheduledArrival: '20:20, Aug 15', estimatedArrival: '20:15, Aug 15' }, gate: '15', terminal: '3', aircraft: 'Boeing 777-300ER', baggageClaim: 'Carousel 12' },
  '6E2022': { airline: 'IndiGo', flightNo: '6E 2022', status: 'Delayed', from: { city: 'Mumbai', code: 'BOM' }, to: { city: 'Dubai', code: 'DXB' }, timing: { scheduledDeparture: '22:00, Aug 15', actualDeparture: null, scheduledArrival: '23:50, Aug 15', estimatedArrival: '01:30, Aug 16' }, gate: 'D5', terminal: '1', aircraft: 'Airbus A321neo', baggageClaim: 'TBD' },
  'UK951': { airline: 'Vistara', flightNo: 'UK 951', status: 'On Time', from: { city: 'New Delhi', code: 'DEL' }, to: { city: 'Mumbai', code: 'BOM' }, timing: { scheduledDeparture: '13:00, Aug 15', actualDeparture: null, scheduledArrival: '15:05, Aug 15', estimatedArrival: '15:05, Aug 15' }, gate: 'A3', terminal: '3', aircraft: 'Airbus A320neo', baggageClaim: 'Carousel 4' },
  'SG8721': { airline: 'SpiceJet', flightNo: 'SG 8721', status: 'Boarding', from: { city: 'Bangalore', code: 'BLR' }, to: { city: 'Kolkata', code: 'CCU' }, timing: { scheduledDeparture: '13:45, Aug 15', actualDeparture: null, scheduledArrival: '16:15, Aug 15', estimatedArrival: '16:15, Aug 15' }, gate: '22', terminal: '1', aircraft: 'Boeing 737-800', baggageClaim: 'TBD' },
  'AI505': { airline: 'Air India', flightNo: 'AI 505', status: 'Departed', from: { city: 'Bangalore', code: 'BLR' }, to: { city: 'New Delhi', code: 'DEL' }, timing: { scheduledDeparture: '12:30, Aug 15', actualDeparture: '12:35, Aug 15', scheduledArrival: '15:10, Aug 15', estimatedArrival: '15:00, Aug 15' }, gate: '18', terminal: '1', aircraft: 'Airbus A321', baggageClaim: 'Carousel 8' },
};

const getStatusStyle = (status) => {
    switch (status) {
        case 'Landed': return 'bg-green-100 text-green-700';
        case 'Delayed': return 'bg-orange-100 text-orange-700';
        case 'On Time': return 'bg-blue-100 text-blue-700';
        case 'Boarding': return 'bg-yellow-100 text-yellow-700 animate-pulse';
        case 'Departed': return 'bg-indigo-100 text-indigo-700';
        default: return 'bg-gray-100 text-gray-700';
    }
};

// --- FEATURED FLIGHT CARD ---
const FeaturedFlightCard = ({ flight }) => (
  <motion.div
    key={flight.flightNo}
    className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden"
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: 'easeOut' }}
  >
    <div className="p-6 bg-gray-50 border-b flex justify-between items-center">
      <div>
        <p className="font-bold text-2xl text-gray-800">{flight.airline} {flight.flightNo}</p>
        <p className="text-gray-500">{flight.aircraft}</p>
      </div>
      <div className={`text-lg font-bold px-4 py-1.5 rounded-full ${getStatusStyle(flight.status)}`}>
        {flight.status}
      </div>
    </div>
    <div className="p-6">
      <div className="flex items-center justify-between">
        <div className="text-left"><p className="text-3xl font-bold text-gray-800">{flight.from.code}</p><p className="text-gray-600">{flight.from.city}</p></div>
        <div className="flex items-center text-gray-400 grow mx-4"><Plane size={20} /><div className="w-full h-px bg-gray-300 border-b border-dashed"></div><ArrowRight size={20} /></div>
        <div className="text-right"><p className="text-3xl font-bold text-gray-800">{flight.to.code}</p><p className="text-gray-600">{flight.to.city}</p></div>
      </div>
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <div className="bg-gray-50 p-4 rounded-lg">
          <p className="font-semibold text-gray-700">Departure</p>
          <p className="text-sm text-gray-500">Scheduled: {flight.timing.scheduledDeparture}</p>
          <p className={`text-sm font-semibold ${flight.timing.actualDeparture ? 'text-gray-700' : 'text-orange-500'}`}>{flight.timing.actualDeparture ? `Actual: ${flight.timing.actualDeparture}` : 'Estimated Departure'}</p>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg">
          <p className="font-semibold text-gray-700">Arrival</p>
          <p className="text-sm text-gray-500">Scheduled: {flight.timing.scheduledArrival}</p>
          <p className={`text-sm font-semibold ${getStatusStyle(flight.status).split(' ')[1]}`}>Estimated: {flight.timing.estimatedArrival}</p>
        </div>
      </div>
    </div>
    <div className="grid lg:grid-cols-2">
        <div className="p-6 border-t lg:border-t-0 lg:border-r"><h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2"><Map size={20} /> Flight Path</h3><div className="h-48 bg-cover bg-center rounded-lg" style={{backgroundImage: "url('https://placehold.co/600x400/E2E8F0/4A5568?text=Live+Map+View')"}}></div></div>
        <div className="p-6 border-t">
            <h3 className="font-bold text-lg text-gray-800 mb-4">Terminal & Baggage</h3>
            <div className="space-y-4">
                <div className="flex items-center gap-3"><Building size={20} className="text-blue-500" /><div><p className="text-sm text-gray-500">Departure</p><p className="font-semibold">Terminal {flight.terminal}, Gate {flight.gate}</p></div></div>
                <div className="flex items-center gap-3"><BaggageClaim size={20} className="text-blue-500" /><div><p className="text-sm text-gray-500">Baggage Claim</p><p className="font-semibold">{flight.baggageClaim}</p></div></div>
            </div>
        </div>
    </div>
  </motion.div>
);

// --- MAIN TRACK FLIGHT PAGE COMPONENT ---
const TrackFlightPage = () => {
  const [flightNumber, setFlightNumber] = useState('');
  const [featuredFlight, setFeaturedFlight] = useState(allFlights['AI505']); // Default featured flight
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    setError('');
    if (!flightNumber) { setError('Please enter a flight number.'); return; }
    setIsLoading(true);
    setTimeout(() => {
      const result = allFlights[flightNumber.toUpperCase()];
      if (result) { setFeaturedFlight(result); } 
      else { setError(`Flight "${flightNumber.toUpperCase()}" not found.`); }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-24 font-sans">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-10">
        <motion.div className="text-center" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold text-gray-800">Real-Time Flight Status</h1>
          <p className="mt-2 text-lg text-gray-600">Track flights with live updates from our network.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <form onSubmit={handleSearch} className="max-w-lg mx-auto bg-white p-2 rounded-full shadow-lg border flex items-center">
            <input type="text" value={flightNumber} onChange={(e) => setFlightNumber(e.target.value)} placeholder="e.g., AI101" className="w-full text-lg bg-transparent px-6 py-3 border-none focus:ring-0" />
            <button type="submit" disabled={isLoading} className="flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 disabled:bg-gray-400">
              {isLoading ? 'Searching...' : <><Search size={20} /><span>Track</span></>}
            </button>
          </form>
        </motion.div>

        {/* Live Flight Board */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2"><RadioTower size={24} /> Live Flight Board</h2>
            <div className="bg-white rounded-2xl shadow-lg border overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="p-4 font-semibold">Flight</th>
                            <th className="p-4 font-semibold hidden md:table-cell">Route</th>
                            <th className="p-4 font-semibold">Time</th>
                            <th className="p-4 font-semibold">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.values(allFlights).map(flight => (
                            <tr key={flight.flightNo} onClick={() => setFeaturedFlight(flight)} className="cursor-pointer hover:bg-gray-100 border-b last:border-b-0">
                                <td className="p-4"><p className="font-bold text-gray-800">{flight.flightNo}</p><p className="text-sm text-gray-500">{flight.airline}</p></td>
                                <td className="p-4 font-medium hidden md:table-cell">{flight.from.code} → {flight.to.code}</td>
                                <td className="p-4"><p className="font-semibold">{flight.timing.scheduledDeparture.split(',')[0]}</p><p className="text-sm text-gray-500">Scheduled</p></td>
                                <td className="p-4"><span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusStyle(flight.status)}`}>{flight.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </motion.div>

        {/* Featured Flight Details */}
        <div className="mt-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Featured Flight Details</h2>
            <AnimatePresence>
                {error && <motion.div className="flex items-center justify-center gap-3 text-red-600 bg-red-50 p-4 rounded-lg" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><XCircle size={20} /><p className="font-medium">{error}</p></motion.div>}
                {featuredFlight && <FeaturedFlightCard flight={featuredFlight} />}
            </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default TrackFlightPage;
