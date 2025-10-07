import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FaHotel,
  FaBars,
  FaTimes,
  FaChevronRight,
  FaConciergeBell,
  FaStar,
  FaEnvelope,
  FaCalendarAlt,
  FaCompass,
  FaUserTie,
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaChevronDown,
} from "react-icons/fa";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const navigate = useNavigate();

  const menuItems = [
    { name: "Home", icon: <FaHotel className="text-lg" />, path: "/" },
    {
      name: "Rooms & Suites",
      icon: <FaCalendarAlt className="text-lg" />,
      path: "#rooms-suites",
      submenu: [
        { name: "Room Grid", path: "/roomssuite" },
        { name: "Room List", path: "/roomlisting" },
      ],
    },
    { name: "About", icon: <FaUserTie className="text-lg" />, path: "/about" },
    { name: "Gallery", icon: <FaCompass className="text-lg" />, path: "/gallery" },
    { name: "Blog", icon: <FaStar className="text-lg" />, path: "/Blogsection" },
    { name: "Contact", icon: <FaEnvelope className="text-lg" />, path: "/contact" },
  ];

  const handleBookNowClick = () => {
    navigate("/single-room");
    setIsMobileMenuOpen(false);
  };

  const handleMenuItemClick = (path) => {
    if (path.startsWith("/")) {
      navigate(path);
    } else {
      const element = document.querySelector(path);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
    setOpenSubmenu(null);
  };

  const toggleSubmenu = (name) => {
    setOpenSubmenu(openSubmenu === name ? null : name);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed w-full z-50 bg-black h-20 shadow-lg shadow-amber-900/20"
      >
        <div className="max-w-7xl mx-auto px-6 h-full">
          <div className="flex justify-between items-center h-full">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-shrink-0"
            >
              <motion.img
                src="/logocloud.png"
                alt="Cloud Nest Logo"
                className="h-12 w-auto"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              />
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              {menuItems.map((item, index) => (
                <div key={item.name} className="relative group">
                  <motion.a
                    href={item.path}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative text-white font-medium group py-2 flex items-center gap-2"
                    onClick={(e) => {
                      e.preventDefault();
                      if (!item.submenu) handleMenuItemClick(item.path);
                    }}
                  >
                    <span className="relative z-10 group-hover:text-amber-400 transition-colors duration-300 flex items-center gap-2">
                      {item.icon}
                      {item.name}
                      {item.submenu && <FaChevronDown className="text-sm" />}
                    </span>
                  </motion.a>

                  {/* Desktop Submenu */}
                  {item.submenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      className="absolute top-full left-0 mt-2 bg-black rounded-lg shadow-lg w-48 py-2 z-50"
                    >
                      {item.submenu.map((subItem, subIndex) => (
                        <motion.a
                          key={subItem.name}
                          href={subItem.path}
                          className="block px-4 py-2 text-white hover:text-amber-400 hover:bg-amber-900/10 transition-colors"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: subIndex * 0.05 }}
                          onClick={(e) => {
                            e.preventDefault();
                            handleMenuItemClick(subItem.path);
                          }}
                        >
                          {subItem.name}
                        </motion.a>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>

            {/* Book Now Button */}
            <motion.div className="hidden md:block">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBookNowClick}
                className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black px-8 py-3 rounded-lg font-semibold shadow-lg flex items-center gap-2"
              >
                <FaCalendarAlt />
                Book Now
              </motion.button>
            </motion.div>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-amber-400 p-2"
            >
              {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              className="fixed inset-0 z-40 md:hidden"
            >
              <motion.div
                className="fixed inset-0 bg-black/80 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMobileMenuOpen(false)}
              />
              <motion.div
                className="fixed right-0 top-0 bottom-0 w-72 bg-black shadow-lg p-6"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
              >
                <div className="flex flex-col h-full">
                  <div className="flex justify-between items-center mb-8">
                    <motion.img
                      src="/logocloud.png"
                      alt="Cloud Nest Logo"
                      className="h-10 w-auto"
                    />
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-amber-400"
                    >
                      <FaTimes size={24} />
                    </motion.button>
                  </div>

                  <div className="space-y-4">
                    {menuItems.map((item, index) => (
                      <div key={item.name}>
                        <motion.a
                          href={item.path}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center space-x-3 text-white hover:text-amber-400 transition-colors duration-300 py-2 group"
                          onClick={(e) => {
                            e.preventDefault();
                            if (item.submenu) toggleSubmenu(item.name);
                            else handleMenuItemClick(item.path);
                          }}
                        >
                          <span className="text-amber-400">{item.icon}</span>
                          <span>{item.name}</span>
                          {item.submenu && (
                            <FaChevronDown
                              className={`ml-auto transition-transform duration-300 ${
                                openSubmenu === item.name ? "rotate-180" : ""
                              }`}
                            />
                          )}
                        </motion.a>

                        {item.submenu && openSubmenu === item.name && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="pl-8 space-y-2"
                          >
                            {item.submenu.map((subItem, subIndex) => (
                              <motion.a
                                key={subItem.name}
                                href={subItem.path}
                                className="block text-white hover:text-amber-400 transition-colors py-1"
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: subIndex * 0.05 }}
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleMenuItemClick(subItem.path);
                                }}
                              >
                                {subItem.name}
                              </motion.a>
                            ))}
                          </motion.div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto mb-40">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleBookNowClick}
                      className="w-full bg-gradient-to-r from-amber-400 to-yellow-500 text-black py-3 rounded-lg font-semibold shadow-lg flex items-center justify-center gap-2"
                    >
                      <FaCalendarAlt />
                      Book Now
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;
