import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";

const galleryData = [
  { id: 1, src: "room1.jpg", category: "Room" },
  { id: 2, src: "room2.jpg", category: "Room" },
  { id: 3, src: "travel1.jpg", category: "Travel" },
  { id: 4, src: "travel2.jpg", category: "Travel" },
  { id: 5, src: "dinning1.webp", category: "Dining" },
  { id: 6, src: "dinning2.jpg", category: "Dining" },
  { id: 7, src: "roo3.jpg", category: "Room" },
  { id: 8, src: "travel3.jpg", category: "Travel" },
  { id: 9, src: "dinning3.jpg", category: "Dining" },
];

const categories = ["All", "Room", "Travel", "Dining"];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [touchedImageId, setTouchedImageId] = useState(null);

  const filteredImages =
    selectedCategory === "All"
      ? galleryData
      : galleryData.filter((img) => img.category === selectedCategory);

  const handleTouchStart = (id) => {
    setTouchedImageId(id);
  };

  const handleTouchEnd = () => {
    // Delay the hiding of the overlay to allow the download action
    setTimeout(() => {
      setTouchedImageId(null);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-black text-white py-12 xs:py-14 sm:py-16 px-4 xs:px-5 sm:px-6">
      {/* 🔹 Hero Video Section */}
      <div className="relative h-[40vh] xs:h-[45vh] sm:h-[50vh] w-full mb-8 xs:mb-10 sm:mb-12 overflow-hidden rounded-3xl shadow-2xl">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
        >
          <source src="gallery.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent drop-shadow-lg"
          >
            Explore Our Gallery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-gray-200 mt-2 xs:mt-3 text-base xs:text-lg sm:text-lg md:text-xl max-w-md xs:max-w-lg sm:max-w-xl"
          >
            Discover our luxurious rooms, travel experiences, and dining delights.
          </motion.p>
        </div>
      </div>

      {/* 🔹 Categories */}
      <div className="flex justify-center flex-wrap gap-3 xs:gap-4 mb-8 xs:mb-10 sm:mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 xs:px-5 py-2 rounded-full font-semibold transition-all duration-300 text-base xs:text-lg sm:text-lg ${
              selectedCategory === cat
                ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-black scale-110 shadow-xl"
                : "bg-gray-800 text-gray-300 hover:bg-gradient-to-r hover:from-yellow-400 hover:to-orange-500 hover:text-black"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 🔹 Gallery Grid */}
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 xs:gap-6 sm:gap-8">
        {filteredImages.map((img, index) => (
          <motion.div
            key={img.id}
            className="relative group rounded-3xl shadow-2xl overflow-hidden cursor-pointer"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            onTouchStart={() => handleTouchStart(img.id)}
            onTouchEnd={handleTouchEnd}
          >
            <img
              src={img.src}
              alt={img.category}
              className="w-full h-60 xs:h-64 sm:h-72 md:h-80 lg:h-64 object-cover rounded-3xl transform transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
            />

            {/* 🔹 Overlay */}
            <div
              className={`absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col justify-between p-3 xs:p-4 transition-all duration-300 ${
                touchedImageId === img.id ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              }`}
            >
              <span className="text-yellow-400 font-bold text-sm xs:text-base sm:text-lg">
                {img.category}
              </span>
              <a
                href={img.src}
                download
                className="self-end text-white bg-yellow-400 p-2 xs:p-3 rounded-full hover:bg-orange-400 shadow-lg transition-all duration-300 transform hover:scale-125 animate-pulse"
              >
                <FaDownload className="text-sm xs:text-base" />
              </a>
            </div>

            {/* 🔹 Glow effect */}
            <div className="absolute inset-0 rounded-3xl border-2 border-yellow-400/20 shadow-[0_0_30px_rgba(255,255,0,0.2)] pointer-events-none"></div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;