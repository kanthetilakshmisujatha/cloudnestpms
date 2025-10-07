import React, { useState, useEffect } from "react";
import { FaUsers, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const RoomCard = ({ image, title, guests, description, price }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="relative w-full max-w-[350px] sm:max-w-[300px] md:max-w-[350px] bg-white/10 backdrop-blur-lg rounded-2xl overflow-hidden mb-20"
    >
      {/* Image Container */}
      <div className="relative h-[200px] sm:h-[220px] md:h-[250px] overflow-hidden group">
        <motion.img
          whileHover={{ scale: 1.1 }}
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative p-4 sm:p-5 md:p-6">
        {/* Floating Price Tag */}
        <div className="absolute -top-6 sm:-top-7 md:-top-8 right-4 sm:right-5 md:right-6 bg-yellow-500 text-white px-3 sm:px-4 py-1 sm:py-2 rounded-lg shadow-lg">
          <span className="font-bold text-sm sm:text-base">{price}</span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">{title}</h3>
        
        <div className="flex items-center gap-2 mb-3 sm:mb-4">
          <span className="flex items-center gap-2 bg-yellow-500/20 text-yellow-400 px-2 sm:px-3 py-1 rounded-full">
            <FaUsers size={14} />
            <span className="text-xs sm:text-sm">{guests}</span>
          </span>
        </div>

        <p className="text-gray-300 text-xs sm:text-sm mb-4 sm:mb-6 line-clamp-2">
          {description}
        </p>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-white py-2 sm:py-3 rounded-xl font-semibold 
          hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 shadow-lg text-sm sm:text-base"
        >
          Book Now
        </motion.button>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-0 left-0 w-24 sm:w-32 h-24 sm:h-32 bg-yellow-500/20 rounded-full blur-2xl" />
        <div className="absolute bottom-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-yellow-600/20 rounded-full blur-2xl" />
      </div>
    </motion.div>
  );
};

const BestRooms = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const rooms = [
    {
      image: "/img5.jpg",
      title: "Standard Double Room",
      guests: "3 adult(s)",
      description: "Furnished in classic and essential style, these comfortable rooms have balconies facing...",
      price: "$50.00",
    },
    {
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=600&auto=format&fit=crop",
      title: "Standard Economic Double",
      guests: "4 adult(s) and 5 child(ren)",
      description: "Our Economy room has everything you might need to relax, at the best rate possible...",
      price: "$30.00",
    },
    {
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=600&auto=format&fit=crop",
      title: "Deluxe Dark Room",
      guests: "3 adult(s) and 2 child(ren)",
      description: "This comfortable, modern hotel is set in the urban center of the city, 10 minutes' walk...",
      price: "$20.00",
    },
    {
      image: "/img2.jpg",
      title: "Family Suite",
      guests: "6 adult(s) and 2 child(ren)",
      description: "Spacious suite perfect for families, featuring separate living areas and premium amenities...",
      price: "$75.00",
    },
    {
      image: "/img4.jpg",
      title: "Executive Room",
      guests: "2 adult(s)",
      description: "Modern business-friendly room with workspace and high-speed internet, perfect for professionals...",
      price: "$65.00",
    },
    {
      image: "/img1.jpg",
      title: "Premium Suite",
      guests: "2 adult(s)",
      description: "Luxurious suite with panoramic views, featuring a private balcony and premium furnishings...",
      price: "$90.00",
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % rooms.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [rooms.length]);

  // Determine number of cards to show based on screen size
  const getVisibleCards = () => {
    if (window.innerWidth < 640) return 1; // Mobile
    if (window.innerWidth < 1024) return 2; // Tablet
    return 3; // Desktop
  };

  const [visibleCards, setVisibleCards] = useState(getVisibleCards());

  useEffect(() => {
    const handleResize = () => {
      setVisibleCards(getVisibleCards());
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
   <div className="relative bg-gradient-to-b from-black via-gray-900 to-black py-3 sm:py-14 md:py-16">

      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-yellow-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-yellow-600/10 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-3xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 mt-10"
        >
          Comfort
        </motion.h2>
        
        <motion.h3
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-xl sm:text-2xl md:text-3xl font-bold text-white mb-8 sm:mb-12 md:mb-16"
        >
          Best Rooms
        </motion.h3>

        <div className="relative flex justify-center items-center">
          {/* Navigation Buttons */}
          <button
            onClick={() => setCurrentIndex((prev) => (prev - 1 + rooms.length) % rooms.length)}
            className="absolute left-0 sm:-left-2 md:-left-4 z-10 bg-yellow-500 text-white p-2 sm:p-3 rounded-full shadow-lg 
            hover:bg-yellow-600 transition-colors transform -translate-y-1/2 top-1/2"
          >
            <FaChevronLeft size={20} />
          </button>

          {/* Cards Container */}
          <div className="flex gap-4 sm:gap-6 md:gap-8 justify-center items-center w-full">
            {Array.from({ length: visibleCards }).map((_, offset) => {
              const index = (currentIndex + offset) % rooms.length;
              return <RoomCard key={index} {...rooms[index]} />;
            })}
          </div>

          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % rooms.length)}
            className="absolute right-0 sm:-right-2 md:-right-4 z-10 bg-yellow-500 text-white p-2 sm:p-3 rounded-full shadow-lg 
            hover:bg-yellow-600 transition-colors transform -translate-y-1/2 top-1/2"
          >
            <FaChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BestRooms;