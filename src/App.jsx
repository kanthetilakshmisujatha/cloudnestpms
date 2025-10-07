// import React from 'react';

//  // Corrected import

// import Navbar from './components/layouts/Navbar';
// import HeroSection from './components/Home/HeroSection';
// import Home from './pages/Home';
// import Footer from './components/layouts/Footer';



// const App = () => {
//   return (
//     <div>
//       <Navbar />
  
      
//        <Home/>
//      <Footer/>
      
//     </div>
//   );
// };

// export default App;
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layouts/Navbar';
import Home from './pages/Home';
import Footer from './components/layouts/Footer';
import SingleRoomPage from './components/Home/SingleRoomPage';
import BlogSection from './pages/BlogSection';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import Gallery from './components/layouts/Gallery';
import RoomListing from './pages/RoomListing';
import RoomListings from './pages/RoomListings';

const App = () => {
  return (
    <Router>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/single-room" element={<SingleRoomPage />} />
          <Route path="/Blogsection" element={<BlogSection />} />
          <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<Contact />} />
                        <Route path="/gallery" element={<Gallery />} />
                        <Route path="/roomlisting" element={<RoomListing />} />
                         <Route path="/roomssuite" element={<RoomListings />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
};

export default App;