import React from 'react';
import { motion } from 'framer-motion';
import { Star, CheckCircle } from 'lucide-react';

// --- ENHANCED MOCK DATA ---
const reviews = [
  {
    name: 'Amit Sharma',
    location: 'Mumbai, IN',
    avatar: 'https://randomuser.me/api/portraits/men/75.jpg',
    rating: 5,
    text: 'Booking my flight to Goa was incredibly easy and I found the prices to be much lower than other sites. The entire process was seamless!',
  },
  {
    name: 'Priya Patel',
    location: 'Delhi, IN',
    avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
    rating: 5,
    text: 'I had to reschedule my flight and the customer service was outstanding. They were quick, helpful, and resolved my issue in minutes.',
  },
  {
    name: 'Rahul Verma',
    location: 'Bangalore, IN',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    rating: 4,
    text: 'Got an amazing discount on my trip to Dubai thanks to their special offer. The website is user-friendly and very transparent with pricing.',
  },
  {
    name: 'Sneha Reddy',
    location: 'Hyderabad, IN',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    rating: 5,
    text: 'As a frequent flyer, iFly has become my go-to platform. The instant e-ticket delivery and easy management of my trips are fantastic features.',
  },
    {
    name: 'Vikram Singh',
    location: 'Chennai, IN',
    avatar: 'https://randomuser.me/api/portraits/men/55.jpg',
    rating: 5,
    text: 'The user interface is clean and modern. I especially appreciate the "Why Choose Us" section which gave me confidence in my booking.',
  },
];

// --- REUSABLE COMPONENTS ---
const StarRating = ({ rating }) => (
  <div className="flex gap-0.5">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={16}
        className={i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
      />
    ))}
  </div>
);

const ReviewCard = ({ review }) => (
  <div className="flex-shrink-0 w-[320px] md:w-[400px] bg-white rounded-xl shadow-lg p-6 mx-4 border">
    <div className="flex items-center mb-4">
      <img src={review.avatar} alt={review.name} className="w-14 h-14 rounded-full object-cover border-2 border-blue-200" />
      <div className="ml-4">
        <h4 className="font-bold text-gray-800">{review.name}</h4>
        <p className="text-sm text-gray-500">{review.location}</p>
      </div>
    </div>
    <StarRating rating={review.rating} />
    <p className="text-gray-600 mt-3 italic">"{review.text}"</p>
    <div className="flex items-center gap-1.5 mt-4 text-green-600">
        <CheckCircle size={16} />
        <span className="text-xs font-semibold">Verified Customer</span>
    </div>
  </div>
);

// --- MAIN REVIEWS COMPONENT ---
const Reviews = () => {
    // Duplicate the reviews to create a seamless loop
    const extendedReviews = [...reviews, ...reviews];

    const marqueeVariants = {
        animate: {
            x: [0, -1856], // Adjust this value based on card width and count
            transition: {
                x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 40, // Adjust duration for speed
                    ease: "linear",
                },
            },
        },
    };

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">What Our Flyers Are Saying</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Real stories from our satisfied customers who trust iFly for their travel needs.
          </p>
        </div>
      </div>

      {/* Scrolling Marquee */}
      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex"
          variants={marqueeVariants}
          animate="animate"
        >
          {extendedReviews.map((review, idx) => (
            <ReviewCard key={idx} review={review} />
          ))}
        </motion.div>
        {/* Fades on the sides */}
        <div className="absolute top-0 left-0 h-full w-16 bg-gradient-to-r from-gray-50 to-transparent"></div>
        <div className="absolute top-0 right-0 h-full w-16 bg-gradient-to-l from-gray-50 to-transparent"></div>
      </div>
    </section>
  );
};

export default Reviews;
