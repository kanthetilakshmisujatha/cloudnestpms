import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const BlogSection = () => {
  const cursorRef = useRef(null);

  useEffect(() => {
    // Custom cursor follow
    const handleMouseMove = (e) => {
      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          x: e.clientX - 10,
          y: e.clientY - 10,
          duration: 0.2,
          ease: "power2.out",
        });
      }
    };
    document.addEventListener("mousemove", handleMouseMove);

    // Animate cards
    gsap.utils.toArray(".card").forEach((card, index) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 80, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          delay: index * 0.2,
        }
      );
    });

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const cardData = [
    {
      title: "Special Offers & Promotions",
      text: "Exclusive deals for romantic getaways, family vacations, or business trips. Maximize your stay with luxury promotions!",
      image:
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1350&q=80",
    
      },
    {
      title: "Event Planning Guides",
      text: "Plan perfect corporate events, weddings, or social gatherings with our expert guides and luxury venue suggestions.",
      image:
       " data:image/jpeg;base64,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",
    },
    {
      title: "Seasonal & Holiday Guides",
      text: "Celebrate the seasons with tailored luxury packages, events, and activities to make every holiday unforgettable.",
      image:
        "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1350&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white py-16 px-6 relative overflow-hidden">
      {/* Custom Cursor */}
      <div
        ref={cursorRef}
        className="w-6 h-6 bg-gradient-to-br from-yellow-400 to-yellow-600 border-2 border-yellow-300 rounded-full fixed pointer-events-none z-50 shadow-lg shadow-yellow-500/40"
        style={{ transform: "translate(-50%, -50%)" }}
      ></div>

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-14 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 mb-6 drop-shadow-[0_0_20px_rgba(255,215,0,0.7)] mt-10">
          Blog
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
          Discover luxury offers, premium guides, and seasonal inspirations for your next unforgettable experience.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-4">
        {cardData.map((card, index) => (
          <div
            key={index}
            className="card relative rounded-3xl overflow-hidden bg-black/60 border border-yellow-500/40 shadow-[0_0_25px_rgba(255,215,0,0.4)] backdrop-blur-lg transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,215,0,0.7)] cursor-none"
          >
            {/* Image */}
            <div className="h-48 overflow-hidden">
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-110"
              />
            </div>

            {/* Content */}
            <div className="p-8 flex flex-col justify-between">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500 drop-shadow-md">
                {card.title}
              </h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                {card.text}
              </p>
              <button className="self-start relative bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold py-2 px-6 rounded-full shadow-lg overflow-hidden group">
                <span className="relative z-10 cursor-pointer">Read More</span>
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-200 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogSection;
