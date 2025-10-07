import React from "react";
import { motion } from "framer-motion";
import { FaBed, FaUtensils, FaHotel } from "react-icons/fa"; // React Icons

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* 🔹 Video Hero Section */}
      <div className="relative h-[400px] md:h-[500px] overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="about.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent drop-shadow-lg"
          >
            About Us
          </motion.h1>
        </div>
      </div>

      {/* 🔹 About Content Section */}
      <div className="max-w-7xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Gold glowing circular image */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative w-60 h-60 md:w-80 md:h-80 mx-auto"
        >
          <img
            src="https://lesroches.edu/wp-content/uploads/2022/07/How_to_become_an_event_manager_hero.jpg"
            alt="Luxury Hotel"
            className="w-full h-full object-cover rounded-full shadow-2xl border-4 border-yellow-400"
          />
          <div className="absolute inset-0 rounded-full bg-yellow-400/20 blur-2xl animate-pulse"></div>
        </motion.div>

        {/* About Text */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-yellow-400">
            Early, Exclusive, Savings
          </h2>
          <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-4">
            Our hotel is dedicated to providing exceptional hospitality,
            blending comfort, luxury, and personalized service to create
            memorable experiences for our guests.
          </p>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
            Whether you’re here for business or leisure, we offer top-tier
            amenities, modern accommodations, and a warm, welcoming atmosphere.
            From exquisite dining options to state-of-the-art event spaces, we
            strive to exceed your expectations at every turn.
          </p>
        </motion.div>
      </div>

      {/* 🔹 Feature Cards */}
      <div className="max-w-6xl mx-auto px-6 grid sm:grid-cols-2 md:grid-cols-3 gap-10 pb-20">
        {[
          {
            title: "Luxury Comfort",
            text: "Spacious rooms, plush interiors, and premium amenities for ultimate relaxation.",
            icon: <FaBed className="text-4xl text-yellow-400 mb-4" />,
          },
          {
            title: "Fine Dining",
            text: "Experience world-class cuisines and signature dishes curated by top chefs.",
            icon: <FaUtensils className="text-4xl text-yellow-400 mb-4" />,
          },
          {
            title: "Event Spaces",
            text: "Host corporate events, weddings, and parties with elegant venues.",
            icon: <FaHotel className="text-4xl text-yellow-400 mb-4" />,
          },
        ].map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="relative p-8 rounded-3xl bg-gradient-to-br from-yellow-400/20 to-yellow-600/10 border border-yellow-500/30 shadow-lg hover:scale-105 transition-transform duration-500 text-center"
          >
            {feature.icon}
            <h3 className="text-xl md:text-2xl font-bold text-yellow-400 mb-3">
              {feature.title}
            </h3>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed">
              {feature.text}
            </p>
            <div className="absolute inset-0 rounded-3xl bg-yellow-400/10 blur-xl opacity-20"></div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AboutUs;
