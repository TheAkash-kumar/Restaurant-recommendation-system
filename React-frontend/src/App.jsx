// ==========================
// App.jsx
// ==========================

import React from "react";


import Navbar from "./components/Navbar.jsx";
import HeroSection from "./components/HeroSection.jsx";
import Category from "./components/Category.jsx";
import PopularRestaurants from "./components/PopularRestaurants.jsx";
import Footer from "./components/footer.jsx";
import Restaurants from "./components/Restaurants.jsx";
import Favorites from "./components/Favorites.jsx";
import Contact from "./components/Contact.jsx";
import RestaurantDetails from "./components/RestaurantDetails.jsx";

// ===== CREATE LATER =====
// import Categories from "./components/Categories.jsx";
// import PopularRestaurants from "./components/PopularRestaurants.jsx";
// import Footer from "./components/Footer.jsx";

import { BrowserRouter, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-black text-white">
        {/* ===== NAVBAR ===== */}
        <Navbar />

        {/* ===== MAIN CONTENT ===== */}
        <main className="flex-1">
          <Routes>
            {/* ========================= */}
            {/* HOME PAGE */}
            {/* ========================= */}

            <Route
              path="/"
              element={
                <div>
                  {/* HERO SECTION */}
                  <HeroSection />

                  {/* CREATE LATER */}
                  <Category />

                  {/* CREATE LATER */}
                  <PopularRestaurants />
                </div>
              }
            />

            {/* ========================= */}
            {/* RESTAURANTS PAGE */}
            {/* ========================= */}

            <Route path="/restaurants" element={<Restaurants />} />

            {/* ========================= */}
            {/* FAVORITES PAGE */}
            {/* ========================= */}

            <Route path="/favorites" element={<Favorites />} />

            {/* ========================= */}
            {/* CONTACT PAGE */}
            {/* ========================= */}

            <Route path="/contact" element={<Contact />} />

            <Route
  path="/restaurant/:id"
  element={<RestaurantDetails />}
/>
          </Routes>
        </main>
        {/* CREATE LATER */}
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;

// import React from "react";
// import Navbar from "./components/Navbar.jsx";

// const App = () => {
//   return (
//     <div className="flex flex-col min-h-screen">
//       <Navbar />
//     </div>
//   );
// };

// export default App;
// --------------------------------------------------------------------------
// import React from "react";
// import Navbar from "./components/Navbar.jsx";

// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Home from "./pages/Home.jsx";
// import Restaurants from "./pages/Restaurants.jsx";
// import Favorites from "./pages/Favorites.jsx";
// import Contact from "./pages/Contact.jsx";
// import Login from "./pages/Login.jsx";

// const App = () => {
//   return (
//     <BrowserRouter>

//       <div className="flex flex-col min-h-screen bg-black">

//         {/* Navbar */}
//         <Navbar />

//         {/* Main Content */}
//         <main className="flex-1">

//           <Routes>

//             <Route path="/" element={<Home />} />

//             <Route
//               path="/restaurants"
//               element={<Restaurants />}
//             />

//             <Route
//               path="/favorites"
//               element={<Favorites />}
//             />

//             <Route
//               path="/contact"
//               element={<Contact />}
//             />

//             <Route
//               path="/login"
//               element={<Login />}
//             />

//           </Routes>

//         </main>

//       </div>

//     </BrowserRouter>
//   );
// };

// export default App;
