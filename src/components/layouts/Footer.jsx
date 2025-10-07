import React from "react";
import { motion } from "framer-motion";
import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn,
  FaWifi,
  FaConciergeBell,
  FaSwimmingPool,
  FaChevronRight,
  FaChevronUp,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaHeart
} from "react-icons/fa";

const Footer = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const socialIcons = [
    { icon: <FaFacebookF />, link: "#" },
    { icon: <FaTwitter />, link: "#" },
    { icon: <FaInstagram />, link: "#" },
    { icon: <FaLinkedinIn />, link: "#" }
  ];

  const services = [
    "24/7 Room Service",
    "Luxury Spa & Wellness",
    "Fine Dining Experience",
    "Event & Wedding Hosting",
    "Airport Transportation",
    "Business Center Access"
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-b from-[#030303] to-black border-t border-amber-500/20 relative">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
        >
          {/* Brand Section */}
          <motion.div variants={item} className="space-y-6">
            <motion.h3 
              className="text-3xl font-serif"
              whileHover={{ scale: 1.05 }}
            >
              <span className="bg-gradient-to-r from-amber-200 to-yellow-400 bg-clip-text text-transparent">
                Cloud Nest
              </span>
            </motion.h3>
            <p className="text-amber-100/70 leading-relaxed">
              Where luxury meets comfort. Experience the pinnacle of hospitality in our prestigious establishment.
            </p>
            <motion.div 
              className="flex space-x-4"
              variants={container}
              initial="hidden"
              animate="show"
            >
              {socialIcons.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.link}
                  whileHover={{ scale: 1.2, color: "#fbbf24" }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-amber-500/10 p-2 rounded-full text-amber-300 hover:bg-amber-500/20 transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={item} className="space-y-6">
            <h4 className="text-xl font-semibold text-amber-200">Quick Links</h4>
            <ul className="space-y-3">
              {['About Us', 'Our Rooms', 'Amenities', 'Booking', 'Contact'].map((link) => (
                <motion.li
                  key={link}
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-2 text-amber-100/70 hover:text-amber-400 cursor-pointer transition-colors"
                >
                  <FaChevronRight className="text-amber-400 text-xs" />
                  <span>{link}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={item} className="space-y-6">
            <h4 className="text-xl font-semibold text-amber-200">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <motion.li
                  key={service}
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-2 text-amber-100/70 hover:text-amber-400 cursor-pointer transition-colors"
                >
                  <FaChevronRight className="text-amber-400 text-xs" />
                  <span>{service}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={item} className="space-y-6">
            <h4 className="text-xl font-semibold text-amber-200">Contact Us</h4>
            <ul className="space-y-4">
              <motion.li 
                whileHover={{ x: 5 }}
                className="flex items-start space-x-3 text-amber-100/70"
              >
                <FaMapMarkerAlt className="text-amber-400 mt-1" />
                <span>123 Luxury Avenue, Crystal City, CS 12345</span>
              </motion.li>
              <motion.li 
                whileHover={{ x: 5 }}
                className="flex items-center space-x-3 text-amber-100/70"
              >
                <FaPhone className="text-amber-400" />
                <span>+1 (555) 123-4567</span>
              </motion.li>
              <motion.li 
                whileHover={{ x: 5 }}
                className="flex items-center space-x-3 text-amber-100/70"
              >
                <FaEnvelope className="text-amber-400" />
                <span>info@cloudnest.com</span>
              </motion.li>
            </ul>

            {/* Newsletter */}
            <div className="pt-4">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Subscribe to newsletter"
                  className="w-full pl-4 pr-12 py-3 bg-black/50 border border-amber-500/30 rounded-lg
                  text-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center
                  bg-amber-400 text-black rounded-full hover:bg-amber-300 transition-colors"
                >
                  →
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 pt-8 border-t border-amber-500/20 text-center"
        >
          <p className="text-amber-100/60 flex items-center justify-center gap-2">
           Copyright © 2024 Eagle Eye Technologies- All Rights Reserved.
          </p>
        </motion.div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1, backgroundColor: "#fbbf24" }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 bg-amber-500 text-black p-3 rounded-full shadow-lg z-50 hover:bg-amber-400 transition-all duration-300"
        title="Scroll to Top"
      >
        <FaChevronUp className="text-lg" />
      </motion.button>
    </footer>
  );
};

export default Footer;