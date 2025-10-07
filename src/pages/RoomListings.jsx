import React, { useState } from "react";
import { FaUsers, FaBed, FaRulerCombined, FaFilter, FaWifi, FaTv, FaStar, FaShoePrints, FaBath } from "react-icons/fa";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { useNavigate } from "react-router-dom";

const RoomCard = ({ id, image, title, guests, beds, size, price, type }) => {
  const navigate = useNavigate();
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [days, setDays] = useState(1);

  // Extract base rate from price string (e.g., "From $50" -> 50)
  const baseRate = parseFloat(price.replace(/[^\d.]/g, ""));

  // Calculate total rate: (adults * baseRate) + (children * 0.5 * baseRate) * days
  const calculateTotal = () => {
    const adultCost = adults * baseRate;
    const childCost = children * (baseRate * 0.5);
    return (adultCost + childCost) * days;
  };

  const handleBookNow = () => {
    navigate(`/single-room`);
  };

  // Categories for RoomCard
  const categories = [
    { icon: FaStar, label: type || "Deluxe Room", color: "text-yellow-400" },
    { icon: FaWifi, label: "Free Wi-Fi", color: "text-blue-300" },
    { icon: FaTv, label: "Smart TV", color: "text-green-300" },
  ];

  return (
    <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.05} transitionSpeed={2000}>
      <motion.div
        className="bg-gradient-to-br from-purple-900/90 to-black/90 rounded-3xl shadow-2xl overflow-hidden border border-yellow-500/20 backdrop-blur-md transition-all duration-500 hover:shadow-[0_0_20px_rgba(234,179,8,0.3)]"
        whileHover={{ y: -10, rotate: 1 }}
      >
        {/* Main Image */}
        <div className="relative h-56 overflow-hidden group">
          <motion.img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.15 }}
            transition={{ duration: 0.7 }}
          />
          <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white font-bold px-4 py-2 rounded-full shadow-lg animate-pulse text-sm">
            ${calculateTotal().toFixed(2)} for {days} day{days > 1 ? "s" : ""}
          </div>
        </div>

        {/* Categorized Image UI */}
        <div className="p-4 sm:p-6 bg-black/60 backdrop-blur-md">
          <div className="grid grid-cols-3 gap-3 mb-4">
            {categories.map((category, index) => (
              <Tilt key={index} tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={1500}>
                <motion.div
                  className="bg-gradient-to-br from-purple-800/80 to-black/80 rounded-xl p-2 shadow-lg border border-yellow-500/20 hover:bg-purple-700/80 transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <category.icon className={`text-2xl ${category.color} mb-1`} />
                  <p className="text-gray-300 text-xs sm:text-sm font-medium text-center">{category.label}</p>
                </motion.div>
              </Tilt>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6">
          <h3 className="text-lg sm:text-xl font-extrabold text-yellow-400 mb-3 tracking-wide drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]">
            {title}
          </h3>
          <p className="text-gray-300 text-xs sm:text-sm mb-4 line-clamp-2 font-light">
            Luxurious comfort with an exquisite ambiance for your stay.
          </p>

          {/* Room Info */}
          <div className="flex justify-between text-gray-300 text-xs sm:text-sm mb-4 sm:mb-5">
            <span className="flex items-center gap-2">
              <FaUsers className="text-yellow-400" /> {guests}
            </span>
            <span className="flex items-center gap-2">
              <FaBed className="text-yellow-400" /> {beds}
            </span>
            <span className="flex items-center gap-2">
              <FaRulerCombined className="text-yellow-400" /> {size} m²
            </span>
          </div>

          {/* Rate Inputs */}
          <div className="grid grid-cols-3 gap-2 mb-4 text-sm sm:text-base">
            <div className="flex flex-col">
              <label className="text-gray-300 mb-1">Adults</label>
              <input
                type="number"
                min="1"
                value={adults}
                onChange={(e) => setAdults(Math.max(1, parseInt(e.target.value) || 1))}
                className="bg-black/50 border border-yellow-500/20 rounded-lg px-2 py-1 text-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-gray-300 mb-1">Children</label>
              <input
                type="number"
                min="0"
                value={children}
                onChange={(e) => setChildren(Math.max(0, parseInt(e.target.value) || 0))}
                className="bg-black/50 border border-yellow-500/20 rounded-lg px-2 py-1 text-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-gray-300 mb-1">Days</label>
              <input
                type="number"
                min="1"
                value={days}
                onChange={(e) => setDays(Math.max(1, parseInt(e.target.value) || 1))}
                className="bg-black/50 border border-yellow-500/20 rounded-lg px-2 py-1 text-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>
          </div>

          {/* Button */}
          <motion.button
            className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black py-2 sm:py-3 rounded-xl font-bold hover:from-yellow-500 hover:to-yellow-700 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBookNow}
          >
            Book Now
          </motion.button>
        </div>
      </motion.div>
    </Tilt>
  );
};

const RoomSuite = ({ id, image, title, guests, beds, size, price, type }) => {
  const navigate = useNavigate();
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [days, setDays] = useState(1);

  // Extract base rate from price string (e.g., "From $50" -> 50)
  const baseRate = parseFloat(price.replace(/[^\d.]/g, ""));

  // Calculate total rate: (adults * baseRate) + (children * 0.5 * baseRate) * days
  const calculateTotal = () => {
    const adultCost = adults * baseRate;
    const childCost = children * (baseRate * 0.5);
    return (adultCost + childCost) * days;
  };

  const handleBookNow = () => {
    navigate(`/single-room`);
  };

  // Categories for RoomSuite
  const categories = [
    { icon: FaStar, label: type || "Grand Suite", color: "text-cyan-400" },
    { icon: FaWifi, label: "High-Speed Wi-Fi", color: "text-teal-300" },
    { icon: FaTv, label: "4K TV", color: "text-cyan-300" },
  ];

  return (
    <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.05} transitionSpeed={2000}>
      <motion.div
        className="bg-gradient-to-br from-teal-900/90 to-black/90 rounded-3xl shadow-xl overflow-hidden border border-cyan-500/20 backdrop-blur-md transition-all duration-500 hover:shadow-[0_0_25px_rgba(6,182,212,0.3)]"
        whileHover={{ y: -10, rotate: 1 }}
      >
        {/* Main Image */}
        <div className="relative h-56 overflow-hidden group">
          <motion.img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.15 }}
            transition={{ duration: 0.7 }}
          />
          <div className="absolute top-4 left-4 bg-gradient-to-r from-cyan-400 to-cyan-600 text-white font-bold px-4 py-2 rounded-full shadow-lg animate-pulse text-sm">
            ${calculateTotal().toFixed(2)} for {days} day{days > 1 ? "s" : ""}
          </div>
        </div>

        {/* Categorized Image UI */}
        <div className="p-4 sm:p-6 bg-black/60 backdrop-blur-md">
          <div className="grid grid-cols-3 gap-3 mb-4">
            {categories.map((category, index) => (
              <Tilt key={index} tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={1500}>
                <motion.div
                  className="bg-gradient-to-br from-teal-800/80 to-black/80 rounded-xl p-2 shadow-md border border-cyan-500/20 hover:bg-teal-700/80 transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <category.icon className={`text-2xl ${category.color} mb-1`} />
                  <p className="text-gray-300 text-xs sm:text-sm font-medium text-center">{category.label}</p>
                </motion.div>
              </Tilt>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6">
          <h3 className="text-lg sm:text-xl font-extrabold text-cyan-400 mb-3 tracking-wide drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]">
            {title}
          </h3>
          <p className="text-gray-300 text-xs sm:text-sm mb-4 line-clamp-2 font-light">
            Exquisite luxury with a celestial ambiance for an unforgettable stay.
          </p>

          {/* Room Info */}
          <div className="flex justify-between text-gray-300 text-xs sm:text-sm mb-4 sm:mb-5">
            <span className="flex items-center gap-2">
              <FaUsers className="text-cyan-400" /> {guests}
            </span>
            <span className="flex items-center gap-2">
              <FaBed className="text-cyan-400" /> {beds}
            </span>
            <span className="flex items-center gap-2">
              <FaRulerCombined className="text-cyan-400" /> {size} m²
            </span>
          </div>

          {/* Rate Inputs */}
          <div className="grid grid-cols-3 gap-2 mb-4 text-sm sm:text-base">
            <div className="flex flex-col">
              <label className="text-gray-300 mb-1">Adults</label>
              <input
                type="number"
                min="1"
                value={adults}
                onChange={(e) => setAdults(Math.max(1, parseInt(e.target.value) || 1))}
                className="bg-black/50 border border-cyan-500/20 rounded-lg px-2 py-1 text-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-gray-300 mb-1">Children</label>
              <input
                type="number"
                min="0"
                value={children}
                onChange={(e) => setChildren(Math.max(0, parseInt(e.target.value) || 0))}
                className="bg-black/50 border border-cyan-500/20 rounded-lg px-2 py-1 text-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-gray-300 mb-1">Days</label>
              <input
                type="number"
                min="1"
                value={days}
                onChange={(e) => setDays(Math.max(1, parseInt(e.target.value) || 1))}
                className="bg-black/50 border border-cyan-500/20 rounded-lg px-2 py-1 text-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          </div>

          {/* Button */}
          <motion.button
            className="w-full bg-gradient-to-r from-cyan-400 to-cyan-600 text-black py-2 sm:py-3 rounded-xl font-bold hover:from-cyan-500 hover:to-cyan-700 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBookNow}
          >
            Book Now
          </motion.button>
        </div>
      </motion.div>
    </Tilt>
  );
};

const RoomListings = () => {
  const rooms = [
    {
      id: "1",
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600",
      title: "Deluxe Dark Room",
      type: "Deluxe Room",
      guests: 2,
      beds: "1 King",
      size: "30",
      price: "From $20",
      component: "RoomCard",
    },
    {
      id: "2",
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600",
      title: "Standard Big Room",
      type: "Standard Room",
      guests: 4,
      beds: "2 Beds",
      size: "40",
      price: "From $25",
      component: "RoomCard",
    },
    {
      id: "3",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600",
      title: "Standard One Person Room",
      type: "Studio Room",
      guests: 1,
      beds: "1 Single",
      size: "20",
      price: "From $10",
      component: "RoomCard",
    },
    {
      id: "4",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600",
      title: "Standard Economic Single Room",
      type: "Standard Room",
      guests: 1,
      beds: "1 Single",
      size: "15",
      price: "From $60",
      component: "RoomCard",
    },
    {
      id: "5",
      image: "/roo3.jpg",
      title: "Standard Double Room",
      type: "Standard Room",
      guests: 2,
      beds: "1 King",
      size: "35",
      price: "From $60",
      component: "RoomSuite",
    },
    {
      id: "6",
      image: "/room2.jpg",
      title: "Standard Economic Double Room",
      type: "Studio Room",
      guests: 2,
      beds: "1 Queen",
      size: "25",
      price: "From $30",
      component: "RoomSuite",
    },
  ];

  // State for filters and mobile filter toggle
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedGuests, setSelectedGuests] = useState([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Toggle checkbox selections
  const toggleFilter = (value, setState, state) => {
    if (state.includes(value)) {
      setState(state.filter((item) => item !== value));
    } else {
      setState([...state, value]);
    }
  };

  // Apply Filters
  const filteredRooms = rooms.filter((room) => {
    const typeMatch =
      selectedTypes.length === 0 || selectedTypes.includes(room.type);
    const guestsMatch =
      selectedGuests.length === 0 || selectedGuests.includes(room.guests);
    return typeMatch && guestsMatch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-950 to-black text-white px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-20">
      {/* Heading */}
      <motion.h1
        className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-yellow-400 text-center mt-8 sm:mt-12 mb-10 sm:mb-16 tracking-wide drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Explore Our Luxurious Rooms
      </motion.h1>

      <div className="max-w-7xl mx-auto">
        {/* Mobile Filter Toggle Button */}
        <div className="md:hidden mb-6">
          <motion.button
            className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black py-2 rounded-xl font-bold flex items-center justify-center gap-2"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaFilter /> {isFilterOpen ? "Hide Filters" : "Show Filters"}
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
          {/* Left Filters */}
          <motion.div
            className={`md:col-span-1 bg-black/50 p-4 sm:p-6 rounded-3xl shadow-2xl border border-yellow-500/20 backdrop-blur-lg max-w-full md:max-w-[280px] max-h-[500px] md:max-h-[600px] overflow-y-auto ${
              isFilterOpen ? "block" : "hidden md:block"
            }`}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-lg sm:text-xl font-bold text-yellow-400 mb-4 sm:mb-6 tracking-wide drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]">
              Refine Your Stay
            </h2>

            {/* Room Type */}
            <div className="mb-4 sm:mb-6">
              <h3 className="text-sm sm:text-base font-semibold text-white mb-2 sm:mb-3 border-b border-yellow-500/30 pb-1 sm:pb-2">
                Room Type
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                {["Deluxe Room", "Standard Room", "Studio Room"].map((type) => (
                  <li key={type} className="flex items-center">
                    <input
                      type="checkbox"
                      className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-400 border-2 border-yellow-400 rounded focus:ring-yellow-500 bg-transparent checked:bg-yellow-400 checked:border-yellow-400 appearance-none relative after:content-['✔'] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:text-black after:text-xs sm:after:text-sm after:font-bold cursor-pointer transition-all duration-300"
                      checked={selectedTypes.includes(type)}
                      onChange={() =>
                        toggleFilter(type, setSelectedTypes, selectedTypes)
                      }
                    />
                    <span className="ml-2 sm:ml-3 text-gray-300 text-sm sm:text-base font-medium">
                      {type}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Guests */}
            <div className="mb-4 sm:mb-6">
              <h3 className="text-sm sm:text-base font-semibold text-white mb-2 sm:mb-3 border-b border-yellow-500/30 pb-1 sm:pb-2">
                Guests
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                {[1, 2, 3, 4].map((g) => (
                  <li key={g} className="flex items-center">
                    <input
                      type="checkbox"
                      className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-400 border-2 border-yellow-400 rounded focus:ring-yellow-500 bg-transparent checked:bg-yellow-400 checked:border-yellow-400 appearance-none relative after:content-['✔'] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:text-black after:text-xs sm:after:text-sm after:font-bold cursor-pointer transition-all duration-300"
                      checked={selectedGuests.includes(g)}
                      onChange={() =>
                        toggleFilter(g, setSelectedGuests, selectedGuests)
                      }
                    />
                    <span className="ml-2 sm:ml-3 text-gray-300 text-sm sm:text-base font-medium">
                      {g}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Room Cards */}
          <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredRooms.length > 0 ? (
              filteredRooms.map((room) => {
                const Component = room.component === "RoomSuite" ? RoomSuite : RoomCard;
                return <Component key={room.id} {...room} />;
              })
            ) : (
              <motion.p
                className="col-span-1 sm:col-span-2 lg:col-span-3 text-center text-yellow-400 text-base sm:text-lg font-semibold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                No rooms match your filters.
              </motion.p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomListings;