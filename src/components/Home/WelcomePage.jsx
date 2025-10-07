import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaHotel, FaBed, FaConciergeBell, FaUserCheck } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const WelcomePage = () => {
  useEffect(() => {
    gsap.fromTo(
      '.welcome-title',
      { x: -100, opacity: 0, scale: 0.95 },
      {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.welcome-title',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
    gsap.fromTo(
      '.welcome-desc',
      { y: 40, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.welcome-desc',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
    gsap.fromTo(
      '.stay-title',
      { x: 100, opacity: 0, scale: 0.95 },
      {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.stay-title',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
    gsap.fromTo(
      '.stay-desc',
      { y: 40, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.stay-desc',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-100 via-white to-yellow-200 relative overflow-hidden">
      {/* Decorative blurred circles */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-yellow-400 rounded-full opacity-30 blur-3xl z-0"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-600 rounded-full opacity-20 blur-3xl z-0"></div>
      <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-yellow-300 rounded-full opacity-20 blur-2xl z-0"></div>
      {/* Card and Zig Zag Images */}
      <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row items-center bg-white/80 backdrop-blur-lg rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.15)] border border-yellow-300 p-0">
        {/* Left Side Text */}
        <div className="flex-1 p-10">
          <h1 className="welcome-title text-5xl md:text-6xl font-serif font-extrabold text-yellow-600 mb-6 flex items-start md:items-center justify-start md:justify-center tracking-wide drop-shadow-xl">
            <span className="bg-gradient-to-r from-yellow-400 via-yellow-600 to-yellow-400 bg-clip-text text-transparent animate-pulse">
              <FaHotel className="mr-3 text-4xl" />
              Welcome
            </span>
          </h1>
          <p className="welcome-desc text-lg md:text-xl text-gray-700 font-medium leading-relaxed mb-8 flex items-start md:items-center justify-start md:justify-center">
            <span className="inline-flex items-center bg-yellow-100 px-4 py-2 rounded-full shadow-sm mr-3">
              <FaUserCheck className="text-yellow-600 text-xl" />
            </span>
            <span>
              Cloud Nest PMS introduces users to the system, highlighting its user-friendly interface and key functionalities.<br />
              <span className="text-yellow-600 font-semibold">Quick overview</span> of essential hotel management tools to streamline daily operations and enhance guest satisfaction.
            </span>
          </p>
          <h1 className="stay-title text-4xl md:text-5xl font-serif font-bold text-yellow-500 mb-4 flex items-start md:items-center justify-start md:justify-center tracking-wide drop-shadow-xl">
            <span className="bg-gradient-to-r from-yellow-500 via-yellow-700 to-yellow-500 bg-clip-text text-transparent animate-pulse">
              <FaBed className="mr-3 text-4xl" />
              Enjoy Your Stay in Our Hotel
            </span>
          </h1>
          <p className="stay-desc text-lg md:text-xl text-gray-700 font-medium leading-relaxed flex items-start md:items-center justify-start md:justify-center">
            <span className="inline-flex items-center bg-yellow-100 px-4 py-2 rounded-full shadow-sm mr-3">
              <FaConciergeBell className="text-yellow-600 text-xl" />
            </span>
            <span>
              Enjoy Your Stay in Our Hotel, emphasizes providing a relaxing and memorable experience for guests, with top-tier amenities and personalized services.<br />
              <span className="text-yellow-600 font-semibold">Comfortable accommodations</span> and exceptional hospitality, every detail is designed for guest satisfaction.
            </span>
          </p>
        </div>
        {/* Right Side Zig Zag Images */}
        <div className="hidden md:flex flex-col gap-8 p-10">
          <img
            src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80"
            alt="Hotel Lobby"
            className="w-40 h-40 object-cover rounded-[60px_20px_60px_20px] shadow-xl border-4 border-yellow-400"
            style={{ clipPath: 'polygon(0 0, 100% 10%, 90% 100%, 0% 90%)' }}
          />
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80"
            alt="Hotel Room"
            className="w-40 h-40 object-cover rounded-[20px_60px_20px_60px] shadow-xl border-4 border-yellow-400 ml-12"
            style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 90%, 0 100%)' }}
          />
          <img
            src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80"
            alt="Hotel Pool"
            className="w-40 h-40 object-cover rounded-[60px_20px_60px_20px] shadow-xl border-4 border-yellow-400"
            style={{ clipPath: 'polygon(0 10%, 100% 0, 90% 100%, 0% 90%)' }}
          />
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;