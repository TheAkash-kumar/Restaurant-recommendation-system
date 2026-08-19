import React, { useState, useRef } from "react";
import logo from "../assets/logo.jpeg";
import heart from "../assets/heart.png";
import search from "../assets/search .png";
import microphone from "../assets/microphone .png";
import { Link, NavLink, useNavigate } from "react-router-dom";
import api from "../axiosConfig"; // 



const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const inputRef = useRef(null);
  const navigate = useNavigate();

  // ===================== AUTHENTICATION FUNCTIONS =====================
  const handleLogin = async (e) => {
    e.preventDefault(); // Page refresh hone se rokega
    try {
      const response = await api.post("/auth/login", { email, password });
      alert("Login Successful!");
      
      
      setIsLoggedIn(true);

      setShowLogin(false); // Modal close karega
      setEmail(""); // Input clear karega
      setPassword("");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/auth/signup", { name, email, password });
      alert("Registration Successful!");
      setShowRegister(false); // Modal close karega
      setName(""); // Inputs clear karega
      setEmail("");
      setPassword("");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  
  const handleLogout = () => {
    setIsLoggedIn(false);
    alert("Logged out successfully!");
  };
  // ====================================================================

  // SEARCH FUNCTION
  const handleSearch = () => {
    const text = searchText.trim().toLowerCase();

    if (!text) {
      alert("Please enter something to search.");
      inputRef.current?.focus();
      return;
    }

    // Home
    if (text.includes("home") || text.includes("welcome") || text.includes("food")) {
      navigate("/");
      return;
    }

    // Restaurants
    if (
      text.includes("restaurant") ||
      text.includes("pizza") ||
      text.includes("burger") ||
      text.includes("biryani") ||
      text.includes("chicken") ||
      text.includes("paneer") ||
      text.includes("coffee")
    ) {
      navigate("/restaurants");
      return;
    }

    // Favorites
    if (text.includes("favorite") || text.includes("wishlist") || text.includes("saved")) {
      navigate("/favorites");
      return;
    }

    // Contact
    if (text.includes("contact") || text.includes("help") || text.includes("support")) {
      navigate("/contact");
      return;
    }

    alert("No result found.");
  };

  // VOICE SEARCH
  const startVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice Search not supported");
      return;
    }

    const audio = new Audio("https://actions.google.com/sounds/v1/cartoon/pop.ogg");
    audio.play();

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.start();

    recognition.onresult = (event) => {
      const voiceText = event.results[0][0].transcript;
      setSearchText(voiceText);
      const lower = voiceText.toLowerCase();

      if (lower.includes("home")) navigate("/");
      else if (lower.includes("restaurant")) navigate("/restaurants");
      else if (lower.includes("favorite")) navigate("/favorites");
      else if (lower.includes("contact")) navigate("/contact");
    };
    recognition.onerror = (event) => {
      console.log(event.error);
    };
  };

  return (
    <div>
      {}
      <header className="bg-black shadow-xl relative z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {}
            <div className="flex-1 flex items-center gap-4">
              <a href="#" className="block">
                <img src={logo} alt="Logo" className="h-8 w-auto sm:h-12" />
              </a>

              {}
              <div className="flex-2 px-2">
                <div className="relative w-full">
                  <input
                    ref={inputRef}
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleSearch();
                      }
                    }}
                    type="text"
                    placeholder="Search products..."
                    className="w-full bg-white text-black rounded-md border border-gray-300 px-8 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <img
                    src={search}
                    alt="Search"
                    onClick={handleSearch}
                    className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-5 border-r border-orange-500 pr-1 cursor-pointer"
                  />
                  <img
                    src={microphone}
                    alt="microphone"
                    onClick={startVoiceSearch}
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 border-l border-blue-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {}
            <div className="px-2 flex md:hidden items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-2xl font-bold text-orange-500"
              >
                ☰
              </button>
            </div>

            {}
            <div className="hidden md:flex items-center gap-4 md:gap-7">
              <button onClick={() => navigate("/favorites")}>
                <img src={heart} alt="Wishlist" className="h-6 w-6" />
              </button>

              {}
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className="rounded-md bg-red-500 px-4 py-2 text-sm font-bold text-white hover:bg-red-600"
                >
                  Logout
                </button>
              ) : (
                <>
                  <button
                    onClick={() => setShowLogin(true)}
                    className="rounded-md bg-orange-400 px-4 py-2 text-sm font-bold text-white hover:bg-orange-500"
                  >
                    Login
                  </button>

                  <button
                    onClick={() => setShowRegister(true)}
                    className="rounded-md bg-white px-4 py-2 text-sm font-bold text-orange-400 hover:text-orange-500"
                  >
                    Register
                  </button>
                </>
              )}
            </div>
          </div>

          {}
          {mobileMenuOpen && (
            <div className="md:hidden mt-2 border-t border-gray-200 pt-2 pb-2 flex flex-col gap-2">
              <button className="flex items-center gap-2">❤️ Wishlist</button>
              
              {}
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className="rounded-md bg-red-500 px-4 py-2 text-sm font-bold text-white hover:bg-red-600 text-left"
                >
                  Logout
                </button>
              ) : (
                <>
                  <button
                    onClick={() => setShowLogin(true)}
                    className="rounded-md bg-orange-400 px-4 py-2 text-sm font-bold text-white hover:bg-orange-500 text-left"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => setShowRegister(true)}
                    className="rounded-md bg-white px-4 py-2 text-sm font-bold text-orange-400 hover:text-orange-500 text-left"
                  >
                    Register
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </header>

      {}
      <header className="bg-black shadow-xl relative z-50 hover:bg-[#1a1a1a]">
        <div className="mx-auto flex h-10 max-w-8xl flex-nowrap items-center gap-2 px-4 sm:px-6 lg:px-10 overflow-x-auto">
          <nav aria-label="Global" className="w-full">
            <ul className="flex flex-nowrap items-center gap-4 md:gap-8 text-xs sm:text-sm justify-start">
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    isActive
                      ? "text-orange-400 underline font-bold"
                      : "text-white font-bold transition hover:text-orange-400 hover:underline"
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/restaurants"
                  className={({ isActive }) =>
                    isActive
                      ? "text-orange-400 underline font-bold"
                      : "text-white font-bold transition hover:text-orange-400 hover:underline"
                  }
                >
                  Restaurants
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/favorites"
                  className={({ isActive }) =>
                    isActive
                      ? "text-orange-400 underline font-bold"
                      : "text-white font-bold transition hover:text-orange-400 hover:underline"
                  }
                >
                  Favorites
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    isActive
                      ? "text-orange-400 underline font-bold"
                      : "text-white font-bold transition hover:text-orange-400 hover:underline"
                  }
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* ======================= LOGIN MODAL ======================= */}
      {showLogin && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9999]">
          <div className="relative bg-white w-80 rounded-xl p-6 shadow-xl">
            <button
              onClick={() => setShowLogin(false)}
              className="absolute top-3 right-4 text-2xl font-bold text-gray-700 hover:text-red-500"
            >
              ×
            </button>
            <h2 className="text-2xl font-bold text-center text-orange-500 mb-5">
              Login
            </h2>

            {}
            <form onSubmit={handleLogin}>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email} // ✅ VALUE BIND KIYA
                onChange={(e) => setEmail(e.target.value)} // ✅ ONCHANGE LAGAAYA
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-md p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-orange-400 text-black "
                required
              />

              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password} // ✅ VALUE BIND KIYA
                onChange={(e) => setPassword(e.target.value)} // ✅ ONCHANGE LAGAAYA
                placeholder="Enter your password"
                className="w-full border border-gray-300 rounded-md p-2 mb-5 focus:outline-none focus:ring-2 focus:ring-orange-400 text-black"
                required
              />

              <button
                type="submit" // ✅ TYPE SUBMIT KIYA
                className="w-full bg-orange-500 text-white py-2 rounded-md font-semibold hover:bg-orange-600"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ======================= REGISTER MODAL ======================= */}
      {showRegister && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9999]">
          <div className="relative bg-white w-80 rounded-xl p-6 shadow-xl">
            <button
              onClick={() => setShowRegister(false)}
              className="absolute top-3 right-4 text-2xl font-bold text-gray-700 hover:text-red-500"
            >
              ×
            </button>
            <h2 className="text-2xl font-bold text-center text-orange-500 mb-5">
              Register
            </h2>

            {}
            <form onSubmit={handleRegister}>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={name} // ✅ VALUE BIND KIYA
                onChange={(e) => setName(e.target.value)} // ✅ ONCHANGE LAGAAYA
                placeholder="Enter your full name"
                className="w-full border border-gray-300 rounded-md p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-orange-400 text-black"
                required
              />

              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-md p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-orange-400 text-black "
                required
              />

              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="Enter your password"
                className="w-full border border-gray-300 rounded-md p-2 mb-5 focus:outline-none focus:ring-2 focus:ring-orange-400 text-black"
                required
              />

              <button
                type="submit" 
                className="w-full bg-orange-500 text-white py-2 rounded-md font-semibold hover:bg-orange-600"
              >
                Register
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;