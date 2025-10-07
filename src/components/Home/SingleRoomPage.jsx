import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useLocation } from "react-router-dom";
import {
  FaSearch,
  FaCalendar,
  FaUsers,
  FaCreditCard,
  FaShieldAlt,
  FaClock,
  FaStar,
  FaWifi,
  FaSwimmingPool,
  FaConciergeBell,
  FaChevronLeft,
  FaChevronRight,
  FaBed,
  FaCoffee,
  FaTv,
} from "react-icons/fa";

const SingleRoomPage = () => {
  const [activeImage, setActiveImage] = useState(0);
  const [checkIn, setCheckIn] = useState(new Date("2025-10-01"));
  const [checkOut, setCheckOut] = useState(new Date("2025-10-02"));
  const [guests, setGuests] = useState(1);
  const [children, setChildren] = useState(0);
  const [showPayment, setShowPayment] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  const hotelImages = [
    {
      url: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80",
      title: "Presidential Suite",
      description: "Experience ultimate luxury",
    },
    {
      url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80",
      title: "Luxury Bathroom",
      description: "Modern amenities",
    },
    {
      url: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80",
      title: "Living Area",
      description: "Spacious comfort",
    },
    {
      url: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80",
      title: "Ocean View",
      description: "Breathtaking vistas",
    },
  ];

  const amenities = [
    { icon: <FaBed className="text-xl sm:text-2xl" />, name: "King Size Bed" },
    { icon: <FaWifi className="text-xl sm:text-2xl" />, name: "High-Speed WiFi" },
    { icon: <FaSwimmingPool className="text-xl sm:text-2xl" />, name: "Infinity Pool" },
    { icon: <FaConciergeBell className="text-xl sm:text-2xl" />, name: "24/7 Service" },
    { icon: <FaCoffee className="text-xl sm:text-2xl" />, name: "Mini Bar" },
    { icon: <FaTv className="text-xl sm:text-2xl" />, name: "Smart TV" },
  ];

  const handleBookNow = () => {
    setShowPayment(true);
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white">
      {/* Inline CSS */}
      <style>{`
        .react-datepicker-custom {
          z-index: 1000 !important;
          width: 100%;
          max-width: 320px;
          margin: 0 auto;
          background-color: #1a1a1a;
          border: 1px solid rgba(251, 191, 36, 0.2);
          border-radius: 0.5rem;
          color: #f3e8c2;
        }
        .react-datepicker__header {
          background-color: #1a1a1a;
          border-bottom: none;
          padding: 8px 0;
        }
        .react-datepicker__day-name,
        .react-datepicker__day,
        .react-datepicker__time-name {
          color: #f3e8c2;
          width: 2.5rem;
          line-height: 2.5rem;
        }
        .react-datepicker__day:hover {
          background-color: rgba(251, 191, 36, 0.2);
        }
        .react-datepicker__day--selected,
        .react-datepicker__day--keyboard-selected {
          background-color: #fbbf24;
          color: #000;
        }
        @media (max-width: 640px) {
          .react-datepicker-custom {
            max-width: 280px;
            font-size: 14px;
          }
          .react-datepicker__day-name,
          .react-datepicker__day,
          .react-datepicker__time-name {
            width: 2rem;
            line-height: 2rem;
          }
          .react-datepicker__header {
            padding: 6px 0;
          }
        }
        /* Ensure select dropdown arrow visibility */
        select::-ms-expand {
          display: none;
        }
        select {
          -webkit-appearance: none;
          -moz-appearance: none;
          appearance: none;
          background: url("data:image/svg+xml;utf8,<svg fill='%23FBBF24' height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/><path d='M0 0h24v24H0z' fill='none'/></svg>") no-repeat right 0.75rem center/16px 16px;
        }
        /* Fix for mobile touch targets */
        button, input, select {
          min-height: 44px;
        }
      `}</style>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] sm:h-screen ">
        {/* Background Image */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${hotelImages[activeImage].url})`,
              backgroundAttachment: "fixed",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80">
              <div className="absolute inset-0 bg-[url('/pattern.png')] opacity-20"></div>
            </div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative h-full flex items-center justify-center px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl w-full"
          >
            {/* Decorative Line */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100px" }}
              transition={{ duration: 1 }}
              className="h-0.5 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto mb-6 sm:mb-8"
            />

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif mb-4 sm:mb-6">
              <span className="block bg-gradient-to-r from-amber-200 via-yellow-200 to-amber-200 bg-clip-text text-transparent">
                Presidential Suite
              </span>
              <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light mt-2 sm:mt-4 block text-amber-100/90">
                EXPERIENCE ULTIMATE LUXURY
              </span>
            </h1>

            {/* Star Rating */}
            <div className="flex justify-center gap-1 sm:gap-2 mb-6 sm:mb-8">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-amber-400 text-base sm:text-lg md:text-2xl" />
              ))}
            </div>

            {/* Price Tag */}
            <div className="inline-block bg-amber-500/10 backdrop-blur-sm border border-amber-500/30 rounded-full px-3 sm:px-4 md:px-6 py-2 mb-6 sm:mb-8 md:mb-12">
              <span className="text-base sm:text-lg md:text-xl font-light">From </span>
              <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-amber-400">$599</span>
              <span className="text-xs sm:text-sm md:text-lg font-light"> / night</span>
            </div>

            {/* Booking Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-black/40 backdrop-blur-md rounded-2xl p-4 sm:p-6 md:p-8 border border-amber-500/20 shadow-[0_0_30px_rgba(251,191,36,0.1)]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-6">
                {/* Date Inputs with DatePicker */}
                <div className="relative">
                  <DatePicker
                    selected={checkIn}
                    onChange={(date) => setCheckIn(date)}
                    dateFormat="MMMM d, yyyy"
                    className="w-full pl-10 pr-4 py-3 bg-black/50 border border-amber-500/30 rounded-lg text-amber-100 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                    wrapperClassName="w-full"
                    popperClassName="react-datepicker-custom"
                    placeholderText="Check-in"
                    popperModifiers={[
                      {
                        name: "preventOverflow",
                        options: {
                          rootBoundary: "viewport",
                          tether: false,
                          altAxis: true,
                        },
                      },
                    ]}
                  />
                  <FaCalendar className="absolute left-3 top-3 text-amber-400 pointer-events-none z-10 text-xs sm:text-sm md:text-base" />
                  <label className="text-xs sm:text-sm text-amber-200/80 block mt-1">Check-in</label>
                </div>

                <div className="relative">
                  <DatePicker
                    selected={checkOut}
                    onChange={(date) => setCheckOut(date)}
                    dateFormat="MMMM d, yyyy"
                    className="w-full pl-10 pr-4 py-3 bg-black/50 border border-amber-500/30 rounded-lg text-amber-100 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                    wrapperClassName="w-full"
                    popperClassName="react-datepicker-custom"
                    placeholderText="Check-out"
                    popperModifiers={[
                      {
                        name: "preventOverflow",
                        options: {
                          rootBoundary: "viewport",
                          tether: false,
                          altAxis: true,
                        },
                      },
                    ]}
                  />
                  <FaCalendar className="absolute left-3 top-3 text-amber-400 pointer-events-none z-10 text-xs sm:text-sm md:text-base" />
                  <label className="text-xs sm:text-sm text-amber-200/80 block mt-1">Check-out</label>
                </div>

                {/* Guest Selectors */}
                <div className="relative">
                  <FaUsers className="absolute left-3 top-3 text-amber-400 text-xs sm:text-sm md:text-base" />
                  <select
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                    className="w-full pl-10 pr-4 py-3 bg-black/50 border border-amber-500/30 rounded-lg text-amber-100 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent appearance-none"
                  >
                    {[1, 2, 3, 4].map((num) => (
                      <option key={num} value={num} className="bg-gray-900">
                        {num} Guest{num > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                  <label className="text-xs sm:text-sm text-amber-200/80 block mt-1">Guests</label>
                </div>

                <div className="relative">
                  <FaUsers className="absolute left-3 top-3 text-amenitiesber-400 text-xs sm:text-sm md:text-base" />
                  <select
                    value={children}
                    onChange={(e) => setChildren(parseInt(e.target.value))}
                    className="w-full pl-10 pr-4 py-3 bg-black/50 border border-amber-500/30 rounded-lg text-amber-100 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent appearance-none"
                  >
                    {[0, 1, 2, 3].map((num) => (
                      <option key={num} value={num} className="bg-gray-900">
                        {num} Child{num !== 1 ? "ren" : ""}
                      </option>
                    ))}
                  </select>
                  <label className="text-xs sm:text-sm text-amber-200/80 block mt-1">Children</label>
                </div>

                {/* Book Now Button */}
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(251,191,36,0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleBookNow}
                  className="w-full sm:w-auto bg-gradient-to-r from-amber-400 to-amber-600 text-black font-bold py-3 px-4 sm:px-6 md:px-8 rounded-lg shadow-[0_0_20px_rgba(251,191,36,0.2)] hover:shadow-[0_0_30px_rgba(251,191,36,0.4)] transition-all duration-300 touch-action-manipulation flex items-center justify-center gap-2 sm:gap-3"
                >
                  <FaCalendar className="text-xs sm:text-sm md:text-base" />
                  <span className="text-xs sm:text-sm md:text-base">BOOK NOW</span>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>

        
           
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer "
        >
          <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-amber-400/50 rounded-full flex justify-center ">
            <div className="w-1 h-1.5 sm:h-2 bg-amber-400 rounded-full mt-2" />
          </div>
        </motion.div>
      </section>

      {/* Room Features Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-black via-[#0C0C0C] to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-center mb-8 sm:mb-12 md:mb-16"
          >
            <span className="bg-gradient-to-r from-amber-200 to-yellow-400 bg-clip-text text-transparent">
              Room Features
            </span>
          </motion.h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-6">
            {amenities.map((amenity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-black/40 backdrop-blur-md rounded-xl p-3 sm:p-4 md:p-6 border border-amber-500/20 hover:border-amber-500/40 transition-all duration-300 group text-center"
              >
                <div className="text-xl sm:text-2xl md:text-3xl text-amber-400 mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300">
                  {amenity.icon}
                </div>
                <h3 className="text-sm sm:text-base md:text-lg font-semibold text-amber-100">{amenity.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-[#0C0C0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-center mb-8 sm:mb-12 md:mb-16"
          >
            <span className="bg-gradient-to-r from-amber-200 to-yellow-400 bg-clip-text text-transparent">
              Room Gallery
            </span>
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {hotelImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="group relative overflow-hidden rounded-xl"
              >
                <div className="aspect-w-16 aspect-h-12">
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover transform transition-transform duration-500 sm:group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4">
                    <h3 className="text-sm sm:text-base md:text-xl font-bold text-white">{image.title}</h3>
                    <p className="text-amber-300 text-xs sm:text-sm md:text-base">{image.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Modal */}
      {showPayment && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#1A1A1A] rounded-2xl p-4 sm:p-6 md:p-8 w-full max-w-[90vw] sm:max-w-md border border-amber-500/20 overflow-y-auto max-h-[90vh]"
          >
            <div className="flex justify-between items-center mb-4 sm:mb-6 md:mb-8">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-amber-100">Payment Details</h3>
              <button
                onClick={() => setShowPayment(false)}
                className="text-amber-400 hover:text-amber-300 text-lg sm:text-xl md:text-2xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <div className="space-y-2">
                <label className="text-amber-200/80 text-xs sm:text-sm">Card Number</label>
                <div className="relative">
                  <FaCreditCard className="absolute left-3 top-3 text-amber-400 text-xs sm:text-sm md:text-base" />
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="w-full pl-10 pr-4 py-3 bg-black/50 border border-amber-500/30 rounded-lg text-amber-100 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="space-y-2">
                  <label className="text-amber-200/80 text-xs sm:text-sm">Expiry Date</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="w-full px-4 py-3 bg-black/50 border border-amber-500/30 rounded-lg text-amber-100 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-amber-200/80 text-xs sm:text-sm">CVV</label>
                  <input
                    type="text"
                    placeholder="123"
                    className="w-full px-4 py-3 bg-black/50 border border-amber-500/30 rounded-lg text-amber-100 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                  />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(251,191,36,0.3)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-bold py-3 sm:py-4 rounded-xl shadow-lg mt-4 sm:mt-6 md:mt-8 touch-action-manipulation"
              >
                Pay Now
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default SingleRoomPage;