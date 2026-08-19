import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

// ================= HEART IMAGE =================
import heartRed from "../assets/heartRed.png";

// ================= FOOD IMAGES =================
import cook1 from "../assets/cook1.jpg";
import cook2 from "../assets/cook2.jpg";
import cook3 from "../assets/cook3.jpg";
import cook4 from "../assets/cook4.jpg";
import cook5 from "../assets/cook5.jpg";
import cook6 from "../assets/cook6.jpg";
import cook7 from "../assets/cook7.jpg";
import cook8 from "../assets/cook8.jpg";
import cook9 from "../assets/cook9.jpg";
import cook10 from "../assets/cook10.jpg";
import cook11 from "../assets/cook11.jpg";
import cook12 from "../assets/cook12.jpg";

const Favorites = () => {
  const navigate = useNavigate();

  const foodImages = [
    cook1, cook2, cook3, cook4, cook5, cook6,
    cook7, cook8, cook9, cook10, cook11, cook12,
  ];

  // Load favorite items from localStorage
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favoriteRestaurants");
    return saved ? JSON.parse(saved) : [];
  });

  // Selected Sort State (Dropdown State)
  const [selectedSort, setSelectedSort] = useState("Recently Added");

  // Applied Sort State (Triggered ONLY on Apply Click)
  const [appliedSort, setAppliedSort] = useState("Recently Added");

  // Save changes to localStorage whenever favorites update
  useEffect(() => {
    localStorage.setItem("favoriteRestaurants", JSON.stringify(favorites));
  }, [favorites]);

  // UNLIKE FUNCTION: Removes card from favorites page
  const handleUnlike = (id) => {
    const updated = favorites.filter((item) => (item.id || item._id) !== id);
    setFavorites(updated);
  };

 
  const handleApplySort = () => {
    setAppliedSort(selectedSort);
  };

  
  let sortedFavorites = [...favorites];

  if (appliedSort === "Highest Rated") {
    sortedFavorites.sort((a, b) => (b.calculatedRating || 4.0) - (a.calculatedRating || 4.0));
  } else if (appliedSort === "A-Z") {
    sortedFavorites.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
  }

  return (
    <div className="w-full px-3 md:px-6 mt-4">
      {/* ================= TOP SECTION ================= */}
      <div className="flex items-start justify-between gap-4">
        {/* LEFT */}
        <div>
          {/* HEADING */}
          <div className="flex items-center gap-3">
            <h1 className="text-white text-2xl md:text-3xl font-bold">
              My Favorites
            </h1>
            {/* HEART */}
            <img
              src={heartRed}
              alt="heart"
              className="w-7 h-7 md:w-8 md:h-8"
            />
          </div>

          {}
          <p className="text-gray-400 text-sm mt-1">
            Restaurants you'll love to revisit
          </p>
        </div>

        {}
        <div className="flex items-center gap-2">
          <select
            value={selectedSort}
            onChange={(e) => setSelectedSort(e.target.value)}
            className="bg-[#111] text-white border border-gray-800 rounded-lg px-4 py-3 outline-none text-sm"
          >
            <option>Recently Added</option>
            <option>Highest Rated</option>
            <option>A-Z</option>
          </select>

          {}
          <button
            onClick={handleApplySort}
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-300"
          >
            Apply
          </button>
        </div>
      </div>

      {/* ================= EMPTY STATE ================= */}
      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-16 bg-[#111] border border-gray-800 rounded-2xl py-16 px-4">
          <h2 className="text-white text-xl font-semibold">
            No Favorites Yet
          </h2>

          <p className="text-gray-400 text-sm mt-2 text-center">
            Start adding restaurants to your favorites list
          </p>

          <button
            onClick={() => navigate("/restaurants")}
            className="mt-5 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
          >
            Explore Restaurants
          </button>
        </div>
      ) : (
        /* ================= FAVORITES CARDS GRID ================= */
        <div className="mt-8">
          {/* DESKTOP VIEW */}
          <div className="hidden md:grid grid-cols-4 gap-5">
            {sortedFavorites.map((item, index) => {
              const itemId = item.id || item._id;

              return (
                <div
                  key={itemId || index}
                  className="bg-[#111] border border-gray-800 rounded-xl overflow-hidden hover:scale-[1.02] transition-all duration-300"
                >
                  <div className="relative">
                    <img
                      src={foodImages[index % foodImages.length]}
                      alt="restaurant"
                      className="w-full h-48 object-cover"
                    />
                    <button
                      onClick={() => handleUnlike(itemId)}
                      className="absolute top-3 right-3"
                    >
                      <img
                        src={heartRed}
                        alt="heart"
                        className="w-8 h-8"
                      />
                    </button>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-white font-semibold text-lg truncate">
                        {item.name || "Unknown Restaurant"}
                      </h2>
                      <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded">
                        ⭐ {item.calculatedRating ? item.calculatedRating.toFixed(1) : "4.0"}
                      </span>
                    </div>

                    <p className="text-gray-400 text-sm mt-2 truncate">
                      {Array.isArray(item.calculatedCuisine)
                        ? item.calculatedCuisine.join(", ")
                        : item.calculatedCuisine || "Multi-Cuisine"}
                    </p>

                    <p className="text-gray-500 text-sm mt-1 line-clamp-1">
                      {item.address || "Location not available"}
                    </p>

                    <div className="flex gap-2 mt-4">
                      <Link
                        to={`/restaurant/${itemId}`}
                        state={{
                          restaurant: item,
                          image: foodImages[index % foodImages.length],
                        }}
                        className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg text-sm font-semibold transition-all duration-300 text-center"
                      >
                        View Details
                      </Link>

                      {/* UNLIKE BUTTON */}
                      <button
                        onClick={() => handleUnlike(itemId)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-300"
                      >
                        Unlike
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* MOBILE VIEW */}
          <div className="md:hidden flex flex-col gap-4">
            {sortedFavorites.map((item, index) => {
              const itemId = item.id || item._id;

              return (
                <div
                  key={itemId || index}
                  className="bg-[#111] border border-gray-800 rounded-xl overflow-hidden flex"
                >
                  <div className="relative">
                    <img
                      src={foodImages[index % foodImages.length]}
                      alt="restaurant"
                      className="w-32 h-32 object-cover"
                    />
                    <button
                      onClick={() => handleUnlike(itemId)}
                      className="absolute top-2 right-2"
                    >
                      <img
                        src={heartRed}
                        alt="heart"
                        className="w-6 h-6"
                      />
                    </button>
                  </div>

                  <div className="p-3 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="text-white font-semibold text-sm">
                        {item.name || "Unknown Restaurant"}
                      </h2>
                      <span className="bg-orange-500 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap">
                        ⭐ {item.calculatedRating ? item.calculatedRating.toFixed(1) : "4.0"}
                      </span>
                    </div>

                    <p className="text-gray-400 text-xs mt-2 truncate">
                      {Array.isArray(item.calculatedCuisine)
                        ? item.calculatedCuisine.join(", ")
                        : item.calculatedCuisine || "Multi-Cuisine"}
                    </p>

                    <p className="text-gray-500 text-xs mt-1 line-clamp-2">
                      {item.address || "Location not available"}
                    </p>

                    <div className="flex items-center gap-2 mt-3">
                      <Link
                        to={`/restaurant/${itemId}`}
                        state={{
                          restaurant: item,
                          image: foodImages[index % foodImages.length],
                        }}
                        className="bg-orange-500 hover:bg-orange-600 text-white text-xs px-3 py-2 rounded-lg transition-all duration-300"
                      >
                        View Details
                      </Link>

                      {/* UNLIKE BUTTON */}
                      <button
                        onClick={() => handleUnlike(itemId)}
                        className="bg-red-600 hover:bg-red-700 text-white text-xs px-2 py-2 rounded-lg transition-all duration-300"
                      >
                        Unlike
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Favorites;