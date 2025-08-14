import React, { useState, useEffect } from "react";
import { Plane, Clock, X, Ticket, Briefcase, Armchair, Circle, LogIn, UserPlus, ArrowLeft } from "lucide-react";

// --- MOCK DATA (ENHANCED FOR SEAT SELECTION) ---
const flights = [
  {
    airline: "IndiGo",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/InterGlobe_Aviation_logo.svg/500px-InterGlobe_Aviation_logo.svg.png",
    flightNo: "6E 2022",
    from: { code: "DEL", city: "Delhi", time: "06:30" },
    to: { code: "DXB", city: "Dubai", time: "08:45" },
    duration: "4h 15m",
    stops: "Direct",
    baggage: "15kg Check-in, 7kg Cabin",
    price: 5499, // Base price as a number
    seatMap: { // Mock seat map data
      rows: 10,
      seatsPerRow: 6,
      aisleAfter: 3,
      occupied: ['1A', '1F', '3C', '4D', '8B'],
      classes: {
        'First': { priceMultiplier: 3, rows: [1, 2] },
        'Business': { priceMultiplier: 2, rows: [3, 4] },
        'Economy': { priceMultiplier: 1, rows: [5, 6, 7, 8, 9, 10] },
      }
    }
  },
  {
    airline: "Air India",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d8/Air_India_logo.svg/500px-Air_India_logo.svg.png",
    flightNo: "AI 131",
    from: { code: "BOM", city: "Mumbai", time: "14:00" },
    to: { code: "LHR", city: "London", time: "18:30" },
    duration: "9h 30m",
    stops: "Direct",
    baggage: "25kg Check-in, 8kg Cabin",
    price: 28999,
    seatMap: {
      rows: 12,
      seatsPerRow: 6,
      aisleAfter: 3,
      occupied: ['2B', '2C', '5A', '7D', '9F', '10A'],
       classes: {
        'First': { priceMultiplier: 3.5, rows: [1, 2, 3] },
        'Business': { priceMultiplier: 2.2, rows: [4, 5, 6] },
        'Economy': { priceMultiplier: 1, rows: [7, 8, 9, 10, 11, 12] },
      }
    }
  },
  {
    airline: "Vistara",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/8/82/Vistara_logo.svg/500px-Vistara_logo.svg.png",
    flightNo: "UK 151",
    from: { code: "BLR", city: "Bangalore", time: "22:15" },
    to: { code: "SIN", city: "Singapore", time: "05:00" },
    duration: "4h 45m",
    stops: "Direct",
    baggage: "20kg Check-in, 7kg Cabin",
    price: 12499,
    seatMap: {
      rows: 10,
      seatsPerRow: 6,
      aisleAfter: 3,
      occupied: ['1A', '1B', '3F', '6C', '6D'],
       classes: {
        'First': { priceMultiplier: 2.8, rows: [1, 2] },
        'Business': { priceMultiplier: 1.8, rows: [3, 4] },
        'Economy': { priceMultiplier: 1, rows: [5, 6, 7, 8, 9, 10] },
      }
    }
  },
];

// --- INTERACTIVE MODAL COMPONENT ---
const FlightModal = ({ flight, onClose }) => {
  const [selectedClass, setSelectedClass] = useState('Economy');
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [view, setView] = useState('selection'); // 'selection' or 'loginPrompt'

  useEffect(() => {
    // Recalculate price when class or seats change
    const classInfo = flight.seatMap.classes[selectedClass];
    const pricePerSeat = flight.price * classInfo.priceMultiplier;
    setTotalPrice(pricePerSeat * selectedSeats.length);
  }, [selectedClass, selectedSeats, flight]);

  const handleClassChange = (className) => {
    setSelectedClass(className);
    setSelectedSeats([]); // Reset seats when class changes
  };

  const handleSeatClick = (seatId) => {
    if (flight.seatMap.occupied.includes(seatId)) return; // Cannot select occupied seats

    setSelectedSeats(prevSeats => 
      prevSeats.includes(seatId) 
        ? prevSeats.filter(s => s !== seatId) // Deselect
        : [...prevSeats, seatId] // Select
    );
  };
  
  const renderSeats = () => {
    const classRows = flight.seatMap.classes[selectedClass].rows;
    const seatRows = [];
    for (let i = 1; i <= flight.seatMap.rows; i++) {
        if (!classRows.includes(i)) continue; // Only render seats for the selected class

        const seats = [];
        for (let j = 0; j < flight.seatMap.seatsPerRow; j++) {
            const seatId = `${i}${String.fromCharCode(65 + j)}`;
            const isOccupied = flight.seatMap.occupied.includes(seatId);
            const isSelected = selectedSeats.includes(seatId);

            let seatClass = 'bg-blue-100 hover:bg-blue-200 text-blue-600';
            if (isOccupied) seatClass = 'bg-gray-300 cursor-not-allowed text-gray-500';
            if (isSelected) seatClass = 'bg-green-500 hover:bg-green-600 text-white';
            
            seats.push(
                <button
                    key={seatId}
                    onClick={() => handleSeatClick(seatId)}
                    disabled={isOccupied}
                    className={`w-8 h-8 rounded text-xs font-semibold transition-colors ${seatClass}`}
                >
                    {seatId}
                </button>
            );
            if (j + 1 === flight.seatMap.aisleAfter) {
                seats.push(<div key={`aisle-${i}`} className="w-8"></div>);
            }
        }
        seatRows.push(<div key={`row-${i}`} className="flex justify-center gap-1.5">{seats}</div>);
    }
    return seatRows;
  };

  const renderSelectionView = () => (
    <>
      <div className="p-6 grid md:grid-cols-2 gap-6">
        {/* Left Panel: Seat Map */}
        <div className="border rounded-lg p-4">
           <div className="flex justify-center gap-4 mb-4">
              {Object.keys(flight.seatMap.classes).map(className => (
                  <button key={className} onClick={() => handleClassChange(className)} className={`px-4 py-1.5 text-sm font-semibold rounded-full transition ${selectedClass === className ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}>
                      {className}
                  </button>
              ))}
           </div>
           <div className="space-y-2 bg-gray-50 p-4 rounded-md overflow-x-auto">
              {renderSeats()}
           </div>
           <div className="flex justify-center gap-4 text-xs mt-4">
              <div className="flex items-center gap-1.5"><Circle size={12} className="text-blue-200 fill-current"/> Available</div>
              <div className="flex items-center gap-1.5"><Circle size={12} className="text-green-500 fill-current"/> Selected</div>
              <div className="flex items-center gap-1.5"><Circle size={12} className="text-gray-300 fill-current"/> Occupied</div>
           </div>
        </div>
        {/* Right Panel: Summary */}
        <div>
          <h4 className="font-bold text-lg mb-2">Booking Summary</h4>
          <div className="bg-gray-50 rounded-lg p-4 space-y-3 border">
            <div className="flex items-center gap-3">
              <img src={flight.logo} alt={`${flight.airline} logo`} className="h-6 object-contain" />
              <div>
                <p className="font-bold text-gray-700">{flight.airline}</p>
                <p className="text-xs text-gray-500">{flight.flightNo}</p>
              </div>
            </div>
            <div className="flex justify-between items-center text-center">
              <div>
                <p className="text-xl font-bold text-gray-800">{flight.from.code}</p>
                <p className="text-sm text-gray-500">{flight.from.time}</p>
              </div>
              <Plane size={20} className="text-gray-400"/>
              <div>
                <p className="text-xl font-bold text-gray-800">{flight.to.code}</p>
                <p className="text-sm text-gray-500">{flight.to.time}</p>
              </div>
            </div>
          </div>
          <div className="mt-4 bg-gray-50 rounded-lg p-4 border">
              <div className="flex justify-between items-center mb-2">
                  <p className="font-semibold">Selected Class:</p>
                  <p className="font-bold text-blue-600">{selectedClass}</p>
              </div>
              <div className="flex justify-between items-center">
                  <p className="font-semibold">Selected Seats:</p>
                  <p className="font-bold text-right">{selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}</p>
              </div>
          </div>
          <div className="mt-4 text-right">
            <p className="text-sm text-gray-500">Total Price</p>
            <p className="text-3xl font-extrabold text-gray-800">₹{totalPrice.toLocaleString('en-IN')}</p>
          </div>
        </div>
      </div>
      <div className="px-6 py-4 bg-gray-50 rounded-b-xl flex justify-end gap-3">
        <button onClick={onClose} className="px-5 py-2 rounded-lg text-gray-700 bg-gray-200 hover:bg-gray-300 font-semibold transition">Cancel</button>
        <button onClick={() => setView('loginPrompt')} disabled={selectedSeats.length === 0} className="px-5 py-2 rounded-lg bg-blue-600 text-white font-semibold transition shadow hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed">Confirm Booking</button>
      </div>
    </>
  );

  const renderLoginPromptView = () => (
    <>
      <div className="p-10 text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Almost There!</h3>
        <p className="text-gray-600 mb-6 max-w-sm mx-auto">
          Please log in or create an account to complete your booking and manage your trip.
        </p>
        <div className="space-y-3">
            <a
                href="/login" // Using href for standalone component
                className="w-full max-w-xs mx-auto flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow"
            >
                <LogIn size={20} />
                Login to Continue
            </a>
            <a
                href="/signup" // Using href for standalone component
                className="w-full max-w-xs mx-auto flex items-center justify-center gap-2 bg-gray-100 text-gray-700 font-semibold px-4 py-3 rounded-lg hover:bg-gray-200 transition-colors"
            >
                <UserPlus size={20} />
                Create an Account
            </a>
        </div>
      </div>
       <div className="px-6 py-4 bg-gray-50 rounded-b-xl flex justify-between gap-3">
          <button onClick={() => setView('selection')} className="flex items-center gap-2 px-5 py-2 rounded-lg text-gray-700 bg-gray-200 hover:bg-gray-300 font-semibold transition">
            <ArrowLeft size={18} />
            Back
          </button>
          <button onClick={onClose} className="px-5 py-2 rounded-lg text-gray-700 font-semibold transition">Close</button>
        </div>
    </>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl transform transition-all duration-300">
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="text-xl font-bold text-gray-800">
            {view === 'selection' ? 'Select Your Seats' : 'Login Required'}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
        </div>
        
        {view === 'selection' ? renderSelectionView() : renderLoginPromptView()}
        
      </div>
    </div>
  );
};


// --- MAIN POPULAR FLIGHTS COMPONENT (Largely Unchanged) ---
const PopularFlights = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState(null);

  const handleBookNow = (flight) => {
    setSelectedFlight(flight);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedFlight(null);
  };

  return (
    <>
      <section id="popular-flights" className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Find Your Next Getaway</h2>
            <p className="mt-4 text-lg text-gray-600">Explore our most popular flight routes at unbeatable prices.</p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {flights.map((flight, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col overflow-hidden">
                <div className="p-5 flex-grow flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                     <img src={flight.logo} alt={`${flight.airline} logo`} className="h-8 w-auto object-contain" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/100x32/eee/ccc?text=Logo'; }}/>
                     <div>
                        <h3 className="font-semibold text-gray-800">{flight.airline}</h3>
                        <p className="text-xs text-gray-500">{flight.flightNo}</p>
                     </div>
                  </div>
                  <div className="flex items-center justify-between my-2">
                    <div className="text-left">
                      <p className="text-2xl font-bold text-gray-800">{flight.from.time}</p>
                      <p className="text-lg font-semibold text-gray-600">{flight.from.code}</p>
                    </div>
                    <div className="text-center grow px-2">
                        <p className="text-sm text-gray-500">{flight.duration}</p>
                        <div className="w-full h-px bg-gray-200 relative my-1">
                            <Plane size={16} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-1 text-gray-400"/>
                        </div>
                        <p className="text-sm text-gray-500">{flight.stops}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-800">{flight.to.time}</p>
                      <p className="text-lg font-semibold text-gray-600">{flight.to.code}</p>
                    </div>
                  </div>
                  <div className="flex-grow"></div>
                  <div className="border-t mt-4 pt-3 text-sm text-gray-600 flex items-center gap-2">
                    <Briefcase size={16} className="text-gray-400"/>
                    <span>{flight.baggage}</span>
                  </div>
                </div>
                <div className="p-4 bg-gray-50/70 flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-500">Starting from</p>
                    <p className="text-xl font-bold text-blue-600">₹{flight.price.toLocaleString('en-IN')}</p>
                  </div>
                  <button onClick={() => handleBookNow(flight)} className="flex items-center gap-2 bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md">
                    <Ticket size={16} />
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {isModalOpen && <FlightModal flight={selectedFlight} onClose={handleCloseModal} />}
    </>
  );
};

export default PopularFlights;
