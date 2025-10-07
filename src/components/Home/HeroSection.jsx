import React, { useState, useEffect } from "react";
import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

const HeroSection = () => {
  const [displayedText, setDisplayedText] = useState("");
  const quote = "Streamline Operations, Elevate Guest Experience, Maximize Revenue";
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (charIndex < quote.length) {
      const timer = setTimeout(() => {
        setDisplayedText((prev) => prev + quote[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 70); // Typing speed: 70ms per character
      return () => clearTimeout(timer);
    }
  }, [charIndex, quote.length]);

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-10"
        autoPlay
        loop
        muted
        playsInline
        // poster="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
      >
        <source src="/suji.mp4" type="video/mp4" />
        <source src="https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {/* Overlay for better text readability */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-black/80 via-black/60 to-black/80 z-20"></div>
      {/* Decorative blurred circles */}
      <div className="absolute top-4 sm:top-8 md:top-10 left-4 sm:left-8 md:left-10 w-40 sm:w-48 md:w-60 h-40 sm:h-48 md:h-60 bg-yellow-400 rounded-full opacity-20 blur-3xl z-20"></div>
      <div className="absolute bottom-4 sm:bottom-8 md:bottom-10 right-4 sm:right-8 md:right-10 w-48 sm:w-60 md:w-72 h-48 sm:h-60 md:h-72 bg-yellow-600 rounded-full opacity-20 blur-3xl z-20"></div>
      {/* Content */}
      <div className="relative z-30 flex flex-col items-center justify-center gap-6 sm:gap-8 md:gap-10 px-4 sm:px-6 lg:px-8 max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl w-full">
        {/* Center Text */}
        <div className="flex-1 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-yellow-400 font-serif italic tracking-wide mb-3 sm:mb-4 leading-tight drop-shadow-2xl animate-pulse">
            {displayedText || <span>&nbsp;</span>}
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white font-serif italic tracking-wide font-medium max-w-xl sm:max-w-2xl mx-auto mb-4 sm:mb-6 drop-shadow-2xl">
            Cloud Nest PMS is a next-generation Property & Hotel Management System designed to simplify hospitality operations, accessible anytime, anywhere.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-xl font-semibold text-base sm:text-lg
            hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 shadow-lg mx-auto"
          >
            Explore
            <FaArrowRight size={16} />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;