import React from "react";
import { motion } from "framer-motion";

const DiningBanner = () => {
  return (
    <div className="relative min-h-screen flex items-center overflow-hidden border-2 border-yellow-400/30 ">
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0">
        <motion.img
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000"
          alt="Restaurant Ambiance"
          className="absolute w-full h-full object-cover opacity-90"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/40 to-black/50 backdrop-blur-[2px]" />
      </div>

      {/* Floating Images */}
      <motion.img
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: [0, -10, 0], opacity: 1 }}
        transition={{ duration: 4, repeat: Infinity }}
        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400"
        alt="Signature Dish"
        className="absolute top-16 -left-6 w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 object-cover rounded-full shadow-[0_0_30px_rgba(251,191,36,0.3)] hidden md:block border-4 border-yellow-400/50"
      />
      <motion.img
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: [0, 10, 0], opacity: 1 }}
        transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
        src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=400"
        alt="Culinary Delight"
        className="absolute bottom-16 -right-6 w-28 h-28 sm:w-40 sm:h-40 md:w-48 md:h-48 object-cover rounded-full shadow-[0_0_30px_rgba(251,191,36,0.3)] hidden md:block border-4 border-yellow-400/50"
      />

      {/* Glowing Orbs */}
      <div className="absolute top-1/4 left-1/4 w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 bg-yellow-400/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 bg-yellow-500/30 rounded-full blur-3xl animate-pulse" />

      <div className="relative max-w-6xl mx-auto text-center text-white z-10 px-4 sm:px-8">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-5xl md:text-7xl font-black mb-4 sm:mb-6 drop-shadow-[0_0_15px_rgba(251,191,36,0.3)]"
        >
          <motion.span
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block bg-gradient-to-r from-yellow-300 via-yellow-200 to-yellow-300 bg-clip-text text-transparent"
          >
            Delicious
          </motion.span>
          <br />
          <span className="text-2xl sm:text-4xl md:text-6xl text-white font-black">Good-time,</span>
          <br />
          <span className="bg-gradient-to-r from-yellow-300 to-yellow-200 bg-clip-text text-transparent text-xl sm:text-2xl md:text-3xl">
            Great Taste
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-sm sm:text-lg md:text-xl font-bold mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] border-l-4 border-r-4 border-yellow-400/30 px-4 sm:px-6 py-3 sm:py-4"
        >
          Experience culinary excellence in every bite. Our master chefs craft unforgettable dishes 
          that blend traditional flavors with modern creativity.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-xs sm:text-md md:text-lg font-semibold mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed text-white italic drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]"
        >
          Savor the moment in our elegant dining space, where every meal becomes a celebration.
        </motion.p>

        {/* Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 
          text-white font-bold py-3 sm:py-4 px-8 sm:px-12 rounded-full text-sm sm:text-lg shadow-[0_0_20px_rgba(251,191,36,0.3)] 
          hover:shadow-[0_0_30px_rgba(251,191,36,0.5)] transform transition-all duration-300 
          uppercase tracking-wide backdrop-blur-sm border-2 border-yellow-400/50"
        >
          <span className="relative z-10">Book Your Table</span>
        </motion.button>
      </div>
    </div>
  );
};

export default DiningBanner;
