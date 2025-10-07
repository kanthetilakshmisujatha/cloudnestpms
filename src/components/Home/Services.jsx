// import React, { useEffect } from "react";
// import { motion, useAnimation } from "framer-motion";
// import { FaWifi, FaConciergeBell, FaSwimmingPool } from "react-icons/fa";

// const ServiceCard = ({ title, description, image, icon: Icon }) => {
//   return (
//     <div className="flex flex-col items-center justify-center bg-black/70 backdrop-blur-lg rounded-2xl shadow-2xl p-4 
//       w-[220px] h-[300px] sm:w-[240px] sm:h-[320px] md:w-[260px] md:h-[340px] 
//       text-white border border-yellow-500/40 
//       hover:scale-105 hover:shadow-[0_8px_32px_0_rgba(255,215,0,0.37)] 
//       transition-all duration-300 hover:border-yellow-400 hover:ring-2 hover:ring-yellow-300 relative overflow-hidden">
//       <div className="absolute inset-0 rounded-2xl pointer-events-none border-2 border-yellow-400 opacity-30 blur-lg"></div>
//       <div className="flex items-center justify-center w-full mb-2">
//         <Icon className="text-3xl sm:text-4xl text-yellow-400 drop-shadow-lg mr-2" />
//       </div>
//       <img
//         src={image}
//         alt={title}
//         className="h-24 sm:h-28 w-full object-cover rounded-xl mb-3 shadow-lg border-2 border-yellow-500"
//       />
//       <h3 className="text-base sm:text-lg font-extrabold mb-2 text-center text-yellow-400 drop-shadow-lg">{title}</h3>
//       <p className="text-xs sm:text-sm text-center text-white">{description}</p>
//     </div>
//   );
// };

// const Services = () => {
//   const controls = useAnimation();

//   const services = [
//     {
//       title: "Enjoy Free Wi-Fi",
//       description: "Fast, reliable Wi-Fi for all guests, everywhere in the hotel.",
//       image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?q=80&w=400&auto=format&fit=crop",
//       icon: FaWifi,
//     },
//     {
//       title: "Concierge Service",
//       description: "Personalized assistance for reservations, travel, and more.",
//       image: "https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?q=80&w=400&auto=format&fit=crop",
//       icon: FaConciergeBell,
//     },
//     {
//       title: "Pool Access",
//       description: "Relax and refresh in our luxurious swimming pool.",
//       image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=400&auto=format&fit=crop",
//       icon: FaSwimmingPool,
//     },
//   ];

//   const radius = 300; // reduce a bit for small screens
//   const cardCount = services.length;

//   const startRotation = () => {
//     controls.start({
//       rotateY: [0, -360],
//       transition: {
//         duration: 18,
//         ease: "linear",
//         repeat: Infinity,
//       },
//     });
//   };

//   useEffect(() => {
//     startRotation();
//   }, []);

//   return (
//     <div className="relative min-h-[650px] sm:min-h-[700px] w-full bg-gradient-to-b from-black via-gray-900 to-black flex flex-col items-center justify-center overflow-hidden">
//       {/* Background circles */}
//       <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[700px] sm:w-[900px] h-[700px] sm:h-[900px] bg-yellow-400 opacity-10 rounded-full blur-3xl z-0"></div>
//       <div className="absolute top-40 left-1/2 transform -translate-x-1/2 w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] bg-yellow-600 opacity-10 rounded-full blur-2xl z-0"></div>
//       <div className="absolute top-80 left-1/2 transform -translate-x-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-yellow-300 opacity-10 rounded-full blur-xl z-0"></div>

//       {/* Title */}
//       <motion.h2
//         initial={{ y: 80, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 1.2, ease: "easeOut" }}
//         className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-yellow-400 text-center mb-16 drop-shadow-lg tracking-wide relative z-10"
//       >
//         Our Services
//       </motion.h2>

//       {/* 3D Carousel */}
//       <div
//         className="relative w-[95%] sm:w-[700px] md:w-[800px] h-[350px] sm:h-[400px] [perspective:1200px] flex items-center justify-center z-10"
//         onMouseEnter={() => controls.stop()}
//         onMouseLeave={() => startRotation()}
//       >
//         <motion.div
//           animate={controls}
//           style={{
//             transformStyle: "preserve-3d",
//           }}
//           className="absolute w-full h-full flex items-center justify-center"
//         >
//           {services.map((service, index) => {
//             const angle = (360 / cardCount) * index;
//             return (
//               <div
//                 key={index}
//                 className="absolute"
//                 style={{
//                   transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
//                 }}
//               >
//                 <ServiceCard {...service} />
//               </div>
//             );
//           })}
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default Services;
import React, { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { FaWifi, FaConciergeBell, FaSwimmingPool } from "react-icons/fa";

const ServiceCard = ({ title, description, image, icon: Icon }) => {
  return (
    <div className="flex flex-col items-center justify-center bg-black/70 backdrop-blur-lg rounded-2xl shadow-2xl p-3 sm:p-4 
      w-[180px] h-[260px] xs:w-[200px] xs:h-[280px] sm:w-[220px] sm:h-[300px] md:w-[240px] md:h-[320px] 
      text-white border border-yellow-500/40 
      hover:scale-105 hover:shadow-[0_8px_32px_0_rgba(255,215,0,0.37)] 
      transition-all duration-300 hover:border-yellow-400 hover:ring-2 hover:ring-yellow-300 relative overflow-hidden">
      <div className="absolute inset-0 rounded-2xl pointer-events-none border-2 border-yellow-400 opacity-30 blur-lg"></div>
      <div className="flex items-center justify-center w-full mb-2">
        <Icon className="text-2xl xs:text-3xl sm:text-4xl text-yellow-400 drop-shadow-lg mr-2" />
      </div>
      <img
        src={image}
        alt={title}
        className="h-20 xs:h-22 sm:h-24 md:h-28 w-full object-cover rounded-xl mb-2 sm:mb-3 shadow-lg border-2 border-yellow-500"
      />
      <h3 className="text-sm xs:text-base sm:text-lg font-extrabold mb-1 sm:mb-2 text-center text-yellow-400 drop-shadow-lg">{title}</h3>
      <p className="text-xs sm:text-sm text-center text-white">{description}</p>
    </div>
  );
};

const Services = () => {
  const controls = useAnimation();
  const [isInteracting, setIsInteracting] = useState(false);

  const services = [
    {
      title: "Enjoy Free Wi-Fi",
      description: "Fast, reliable Wi-Fi for all guests, everywhere in the hotel.",
      image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?q=80&w=400&auto=format&fit=crop",
      icon: FaWifi,
    },
    {
      title: "Concierge Service",
      description: "Personalized assistance for reservations, travel, and more.",
      image: "https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?q=80&w=400&auto=format&fit=crop",
      icon: FaConciergeBell,
    },
    {
      title: "Pool Access",
      description: "Relax and refresh in our luxurious swimming pool.",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=400&auto=format&fit=crop",
      icon: FaSwimmingPool,
    },
  ];

  const getRadius = () => {
    if (window.innerWidth < 480) return 200; // Extra small screens
    if (window.innerWidth < 640) return 240; // Small screens
    if (window.innerWidth < 768) return 280; // Medium screens
    return 300; // Larger screens
  };

  const [radius, setRadius] = useState(getRadius());
  const cardCount = services.length;

  const startRotation = () => {
    if (!isInteracting) {
      controls.start({
        rotateY: [0, -360],
        transition: {
          duration: 18,
          ease: "linear",
          repeat: Infinity,
        },
      });
    }
  };

  useEffect(() => {
    startRotation();
    const handleResize = () => {
      setRadius(getRadius());
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isInteracting]);

  const handleInteractionStart = () => {
    setIsInteracting(true);
    controls.stop();
  };

  const handleInteractionEnd = () => {
    setIsInteracting(false);
    startRotation();
  };

  return (
    <div className="relative min-h-[550px] xs:min-h-[600px] sm:min-h-[650px] md:min-h-[700px] w-full bg-gradient-to-b from-black via-gray-900 to-black flex flex-col items-center justify-center overflow-hidden">
      {/* Background circles */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[500px] xs:w-[600px] sm:w-[700px] md:w-[900px] h-[500px] xs:h-[600px] sm:h-[700px] md:h-[900px] bg-yellow-400 opacity-10 rounded-full blur-3xl z-0"></div>
      <div className="absolute top-40 left-1/2 transform -translate-x-1/2 w-[400px] xs:w-[500px] sm:w-[600px] md:w-[700px] h-[400px] xs:h-[500px] sm:h-[600px] md:h-[700px] bg-yellow-600 opacity-10 rounded-full blur-2xl z-0"></div>
      <div className="absolute top-80 left-1/2 transform -translate-x-1/2 w-[300px] xs:w-[400px] sm:w-[500px] md:w-[500px] h-[300px] xs:h-[400px] sm:h-[500px] md:h-[500px] bg-yellow-300 opacity-10 rounded-full blur-xl z-0"></div>

      {/* Title */}
      <motion.h2
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-extrabold text-yellow-400 text-center mb-12 xs:mb-14 sm:mb-16 drop-shadow-lg tracking-wide relative z-10"
      >
        Our Services
      </motion.h2>

      {/* 3D Carousel */}
      <div
        className="relative w-[90%] xs:w-[95%] sm:w-[700px] md:w-[800px] h-[300px] xs:h-[320px] sm:h-[350px] md:h-[400px] [perspective:1000px] xs:[perspective:1100px] sm:[perspective:1200px] flex items-center justify-center z-10"
        onMouseEnter={handleInteractionStart}
        onMouseLeave={handleInteractionEnd}
        onTouchStart={handleInteractionStart}
        onTouchEnd={handleInteractionEnd}
      >
        <motion.div
          animate={controls}
          style={{
            transformStyle: "preserve-3d",
          }}
          className="absolute w-full h-full flex items-center justify-center"
        >
          {services.map((service, index) => {
            const angle = (360 / cardCount) * index;
            return (
              <div
                key={index}
                className="absolute"
                style={{
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                }}
              >
                <ServiceCard {...service} />
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default Services;