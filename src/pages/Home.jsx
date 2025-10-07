import React from 'react';
import HeroSection from '../components/Home/HeroSection';

import WelcomePage from '../components/Home/WelcomePage';
import AmenitiesSection from '../components/Home/AmenitiesSection';
import Services from '../components/Home/Services';
import BestRooms from '../components/Home/BestRooms';
import DiningBanner from '../components/Home/DiningBanner';
import Testimonials from '../components/Home/Testimonials';
import SingleRoomPage from '../components/Home/SingleRoomPage';

const Home = () => {
  return (
    <div >
      {/* Hero Section */}
      <HeroSection />

      {/* First Card Carousel */}

        
        <WelcomePage/>
   <AmenitiesSection/>
   <Services autoplay={true} pauseOnHover={true} />
   <BestRooms/>
   <DiningBanner/>
   <Testimonials/>
   
   <SingleRoomPage/>

      
     
    
    </div>
  );
};

export default Home;