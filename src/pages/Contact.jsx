import React from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* 🔹 Hero with Video / Image */}
      <div className="relative h-[40vh] md:h-[50vh] lg:h-[60vh] w-full">
        <video
          className="absolute inset-0 w-full h-full object-cover rounded-b-3xl"
          autoPlay
          muted
          loop
        >
          <source src="touch.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent drop-shadow-lg"
          >
            Get in Touch
          </motion.h1>
          <p className="text-gray-200 mt-3 text-sm sm:text-base md:text-lg max-w-xl">
            We’re here to assist you with any queries. Reach out anytime!
          </p>
        </div>
      </div>

      {/* 🔹 Contact Form & Info */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/5 p-6 sm:p-8 rounded-3xl shadow-lg border border-yellow-500/30"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-yellow-400 mb-6">
            Send us a Message
          </h2>
          <form className="space-y-4 sm:space-y-6">
            <div>
              <label className="block mb-1 sm:mb-2 text-gray-200">Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full p-2 sm:p-3 rounded-xl bg-black border border-yellow-500/40 text-white focus:outline-none focus:border-yellow-400"
              />
            </div>
            <div>
              <label className="block mb-1 sm:mb-2 text-gray-200">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full p-2 sm:p-3 rounded-xl bg-black border border-yellow-500/40 text-white focus:outline-none focus:border-yellow-400"
              />
            </div>
            <div>
              <label className="block mb-1 sm:mb-2 text-gray-200">Message</label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="w-full p-2 sm:p-3 rounded-xl bg-black border border-yellow-500/40 text-white focus:outline-none focus:border-yellow-400"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full py-2 sm:py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold hover:scale-105 transition-transform duration-300 shadow-lg"
            >
              Send Message
            </button>
          </form>
        </motion.div>

        {/* Contact Info & Map */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="space-y-6 sm:space-y-8"
        >
          {/* Office Info */}
          <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/5 p-6 sm:p-8 rounded-3xl shadow-lg border border-yellow-500/30 flex items-start gap-4">
            <FaMapMarkerAlt className="text-yellow-400 text-3xl mt-1" />
            <div>
              <h3 className="text-xl font-bold text-yellow-400 mb-1 sm:mb-2">
                Our Office
              </h3>
              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                1000 Bearcat Way Suite 105 Unit 5 <br />
                Morrisville, NC 27560
              </p>
            </div>
          </div>

          {/* Call Info */}
          <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/5 p-6 sm:p-8 rounded-3xl shadow-lg border border-yellow-500/30 flex items-start gap-4">
            <FaPhoneAlt className="text-yellow-400 text-3xl mt-1" />
            <div>
              <h3 className="text-xl font-bold text-yellow-400 mb-1 sm:mb-2">
                Call Us
              </h3>
              <p className="text-gray-300 text-sm sm:text-base">(919) 439-6578</p>
            </div>
          </div>

          {/* Email Info */}
          <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/5 p-6 sm:p-8 rounded-3xl shadow-lg border border-yellow-500/30 flex items-start gap-4">
            <FaEnvelope className="text-yellow-400 text-3xl mt-1" />
            <div>
              <h3 className="text-xl font-bold text-yellow-400 mb-1 sm:mb-2">
                Email Us
              </h3>
              <p className="text-gray-300 text-sm sm:text-base">hr@eagleiitech.com</p>
            </div>
          </div>

          {/* Google Map */}
          <div className="overflow-hidden rounded-3xl border border-yellow-500/30 shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3236.72196430337!2d-78.8256!3d35.8324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89ac5f5bcae1f6ab%3A0x7b3ef9a122e4ec44!2s1000%20Bearcat%20Way%2C%20Morrisville%2C%20NC%2027560%2C%20USA!5e0!3m2!1sen!2sin!4v1698660000000!5m2!1sen!2sin"
              width="100%"
              height="250"
              allowFullScreen=""
              loading="lazy"
              className="rounded-2xl"
            ></iframe>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
