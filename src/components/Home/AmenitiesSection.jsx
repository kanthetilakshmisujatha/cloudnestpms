import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaSpa, FaUtensils, FaUsers, FaDumbbell } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const AmenitiesSection = () => {
  const cardRefs = useRef([]);

  useEffect(() => {
    gsap.fromTo(
      '.amenity-card',
      { opacity: 0, y: 100, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.2,
        stagger: 0.2,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.amenities-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    gsap.fromTo(
      '.bg-video',
      { opacity: 0 },
      {
        opacity: 0.2,
        duration: 2,
        scrollTrigger: {
          trigger: '.amenities-section',
          start: 'top 90%',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const amenities = [
    {
      title: '24H Room Service',
      icon: <FaSpa className="text-4xl sm:text-5xl text-yellow-400" />,
      frontText: 'Round-the-clock luxury service',
      backText:
        'Professional staff available 24/7 to cater to your every need with personalized attention and prompt service.',
      videoUrl: '/video.mp4',
    },
    {
      title: 'Restaurant & Bars',
      icon: <FaUtensils className="text-4xl sm:text-5xl text-yellow-400" />,
      frontText: 'Gourmet dining experience',
      backText:
        'Award-winning cuisine with international flavors, crafted by world-class chefs in elegant settings.',
      videoUrl: '/rest.mp4',
    },
    {
      title: 'Events & Meetings',
      icon: <FaUsers className="text-4xl sm:text-5xl text-yellow-400" />,
      frontText: 'Corporate elegance & celebrations',
      backText:
        'State-of-the-art facilities for successful conferences, weddings, and unforgettable special events.',
      videoUrl: '/video1.mp4',
    },
    {
      title: 'Fitness & Spa',
      icon: <FaDumbbell className="text-4xl sm:text-5xl text-yellow-400" />,
      frontText: 'Wellness sanctuary',
      backText:
        'World-class spa treatments, fitness center, and holistic wellness programs for complete rejuvenation.',
      videoUrl: '/spa.mp4',
    },
  ];

  const handleCardHover = (card, isHovering, index) => {
    if (isHovering) {
      cardRefs.current.forEach((otherCard, otherIndex) => {
        if (otherIndex !== index) {
          gsap.to(otherCard, {
            scale: 1,
            boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
            duration: 0.6,
          });
        }
      });
      gsap.to(card, {
        scale: 1.1,
        boxShadow: '0 12px 30px 0 rgba(0,0,0,0.6)',
        duration: 0.6,
        ease: 'power2.inOut',
      });
    } else {
      gsap.to(card, {
        scale: 1,
        boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
        duration: 0.6,
        ease: 'power2.inOut',
      });
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden amenities-section bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video
          className="bg-video w-full h-full object-cover opacity-40"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2070&q=80"
        >
          <source src="/background.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60 shadow-[0_0_120px_40px_rgba(0,0,0,0.7)]"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-12 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif font-extrabold text-yellow-400 mb-4 drop-shadow-2xl tracking-wide">
            Our Amenities
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
            Experience luxury redefined with our world-class facilities designed
            for your ultimate comfort and satisfaction
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="amenities-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 max-w-7xl mx-auto w-full">
          {amenities.map((amenity, index) => (
            <div
              key={index}
              ref={(el) => (cardRefs.current[index] = el)}
              className="amenity-card group relative"
              onMouseEnter={() =>
                handleCardHover(cardRefs.current[index], true, index)
              }
              onMouseLeave={() =>
                handleCardHover(cardRefs.current[index], false, index)
              }
            >
              <div className="card-container relative w-full h-72 sm:h-80 lg:h-96 rounded-3xl overflow-hidden shadow-2xl cursor-pointer bg-black border border-yellow-400 hover:border-yellow-500 transition-all duration-300">
                {/* Card Video Background */}
                <video
                  src={amenity.videoUrl}
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 sm:px-6 text-center">
                  <div className="card-icon mb-3 sm:mb-4">
                    <div className="p-3 sm:p-4 rounded-full bg-yellow-500/20 border border-yellow-400 shadow-lg">
                      {amenity.icon}
                    </div>
                  </div>
                  <h3 className="card-title text-lg sm:text-xl lg:text-2xl font-bold text-yellow-400 mb-2">
                    {amenity.title}
                  </h3>
                  <p className="card-text text-sm sm:text-base text-white font-medium mb-2">
                    {amenity.frontText}
                  </p>
                  <p className="card-text text-xs sm:text-sm text-gray-200">
                    {amenity.backText}
                  </p>
                </div>
                <div className="absolute inset-0 rounded-3xl pointer-events-none border border-yellow-400 opacity-10 blur-md"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
