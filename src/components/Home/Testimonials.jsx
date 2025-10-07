import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const testimonials = [
    {
      name: "Angelina S. Morris",
      quote: "I loved the restaurant! The food was delicious, and the ambiance was perfect for a relaxing evening. I can't wait to return.",
      image: "https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg",
      role: "Food Critic",
    },
    {
      name: "John D. Smith",
      quote: "Exceptional service and mouth-watering dishes. The atmosphere made our date night unforgettable. Highly recommended!",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1480&auto=format&fit=crop&w=600&h=600&q=80",
      role: "Regular Customer",
    },
    {
      name: "Sarah L. Johnson",
      quote: "From the appetizers to dessert, everything was top-notch. Warm hospitality and great flavors—will be back soon!",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1480&auto=format&fit=crop&w=600&h=600&q=80",
      role: "Food Blogger",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <div className="relative min-h-[500px] sm:min-h-[600px] bg-gradient-to-br from-black via-gray-900 to-black py-12 sm:py-20 overflow-hidden">
      {/* Inline CSS */}
      <style>{`
        /* Ensure navigation buttons and indicator dots have large touch targets */
        .testimonial-nav-button {
          min-width: 44px;
          min-height: 44px;
        }
        /* Optimize decorative elements for mobile */
        @media (max-width: 640px) {
          .decorative-circle {
            width: 12rem;
            height: 12rem;
            filter: blur(2rem);
          }
        }
        /* Ensure image container doesn't overflow */
        .testimonial-image {
          max-width: 100%;
          height: auto;
        }
        /* Smaller indicator dots with padding for touch target */
        .testimonial-indicator {
          padding: 12px;
        }
      `}</style>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-48 sm:w-64 h-48 sm:h-64 bg-yellow-500/10 rounded-full blur-2xl sm:blur-3xl animate-pulse decorative-circle"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 sm:w-64 h-48 sm:h-64 bg-yellow-600/10 rounded-full blur-2xl sm:blur-3xl animate-pulse decorative-circle"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Enhanced Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 sm:mb-16"
        >
          <span className="bg-gradient-to-r from-yellow-200 to-yellow-500 bg-clip-text text-transparent">
            What Our Guests Say
          </span>
        </motion.h2>

        {/* Carousel Container */}
        <div className="relative min-h-[300px] sm:h-[400px]">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="absolute w-full"
            >
              <div className="flex flex-col items-center">
                {/* Quote Icon */}
                <FaQuoteLeft className="text-3xl sm:text-4xl text-yellow-500 mb-6 sm:mb-8" />

                {/* Image */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="relative w-24 h-24 sm:w-32 sm:h-32 mb-6 sm:mb-8 testimonial-image"
                >
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-full h-full rounded-full object-cover border-2 sm:border-4 border-yellow-400 shadow-[0_0_15px_rgba(251,191,36,0.2)] sm:shadow-[0_0_20px_rgba(251,191,36,0.3)]"
                  />
                  <div className="absolute inset-0 rounded-full shadow-[inset_0_0_15px_rgba(251,191,36,0.15)] sm:shadow-[inset_0_0_20px_rgba(251,191,36,0.2)]"></div>
                </motion.div>

                {/* Quote */}
                <motion.blockquote
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-white text-base sm:text-lg md:text-xl text-center max-w-xl sm:max-w-2xl mb-6 sm:mb-8 italic"
                >
                  "{testimonials[currentIndex].quote}"
                </motion.blockquote>

                {/* Name and Role */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-center"
                >
                  <h3 className="text-yellow-400 font-bold text-lg sm:text-xl mb-1 sm:mb-2">
                    {testimonials[currentIndex].name}
                  </h3>
                  <p className="text-yellow-200/80 text-xs sm:text-sm">
                    {testimonials[currentIndex].role}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={() => {
              setDirection(-1);
              setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
            }}
            className="absolute left-2 sm:left-0 top-1/2 -translate-y-1/2 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 p-2 sm:p-3 rounded-full transform sm:-translate-x-1/2 transition-all duration-300 testimonial-nav-button touch-action-manipulation"
          >
            <FaChevronLeft size={20} className="sm:w-6 sm:h-6" />
          </button>
          <button
            onClick={() => {
              setDirection(1);
              setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
            }}
            className="absolute right-2 sm:right-0 top-1/2 -translate-y-1/2 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 p-2 sm:p-3 rounded-full transform sm:translate-x-1/2 transition-all duration-300 testimonial-nav-button touch-action-manipulation"
          >
            <FaChevronRight size={20} className="sm:w-6 sm:h-6" />
          </button>
        </div>

      

      </div>
    </div>
  );
};

export default Testimonials;