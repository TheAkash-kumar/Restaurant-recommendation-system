import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import api from "../axiosConfig";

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

// ================= HEART IMAGES =================
import heart from "../assets/heart.png";
import heartRed from "../assets/heartRed.png";

const RestaurantCards = ({ filters }) => {
  // ================= STATES =================
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(8);

  // Load favorites from localStorage so they stay synced across pages
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favoriteRestaurants");
    return saved ? JSON.parse(saved) : [];
  });

  // City search state
  const [searchCity, setSearchCity] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const location = useLocation();

  const foodImages = [
    cook1, cook2, cook3, cook4, cook5, cook6,
    cook7, cook8, cook9, cook10, cook11, cook12,
  ];

  // Dummy Cuisines array to assign if backend doesn't send cuisine
  const sampleCuisines = ["Indian", "Chinese", "Pizza", "Burger"];

  // ================= FETCH API =================
  const fetchRestaurants = async (cityName = "") => {
    try {
      setLoading(true);
      setErrorMsg("");
      let response;

      if (cityName) {
        response = await api.get("/restaurants/search", {
          params: { q: cityName.toLowerCase() }
        });
      } else {
        response = await api.get("/restaurants/nearby", {
          params: { lat: 22.8046, lon: 86.2029 }
        });
      }

      setRestaurants(response.data.restaurants || []);
    } catch (error) {
      console.log("API Error :", error);
      setRestaurants([]);
      setErrorMsg(error.response?.data?.message || "Restaurants not found for this city.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  // Save favorites to localStorage whenever favorites state changes
  useEffect(() => {
    localStorage.setItem("favoriteRestaurants", JSON.stringify(favorites));
  }, [favorites]);

  // ================= SEARCH HANDLER =================
  const handleCitySubmit = (e) => {
    e.preventDefault();
    if (searchCity.trim()) {
      fetchRestaurants(searchCity);
    } else {
      fetchRestaurants();
    }
  };

  // ================= FAVORITE TOGGLE =================
  const toggleFavorite = (item) => {
    const id = item.id || item._id;
    const isAlreadyFav = favorites.some((fav) => (fav.id || fav._id) === id);

    if (isAlreadyFav) {
      setFavorites(favorites.filter((fav) => (fav.id || fav._id) !== id));
    } else {
      setFavorites([...favorites, item]);
    }
  };

  // ================= VIEW MORE =================
  const handleViewMore = () => {
    if (window.innerWidth < 768) {
      setVisible((prev) => prev + 2);
    } else {
      setVisible((prev) => prev + 4);
    }
  };

  // ================= MULTI-FILTER & SORT LOGIC =================
  let displayRestaurants = restaurants.map((item, index) => {
    const realOrFakeRating = item.rating 
      ? parseFloat(item.rating) 
      : 3.5 + ((index % 4) * 0.4);

    const realOrFakeCuisine = item.cuisine 
      ? item.cuisine 
      : sampleCuisines[index % sampleCuisines.length];

    const realOrFakePopularity = item.popularity || (100 - index * 5);

    return {
      ...item,
      calculatedRating: realOrFakeRating,
      calculatedCuisine: realOrFakeCuisine,
      calculatedPopularity: realOrFakePopularity,
    };
  });

  // ALL FILTERS WORK TOGETHER SIMULTANEOUSLY HERE
  if (filters) {
    // 1. FILTER BY CUISINE (Indian, Chinese, Pizza, Burger)
    if (filters.cuisine && filters.cuisine !== "All Cuisines") {
      const userChoice = filters.cuisine.toLowerCase();

      displayRestaurants = displayRestaurants.filter((item) => {
        const name = (item.name || "").toLowerCase();
        const cuisineText = Array.isArray(item.calculatedCuisine) 
          ? item.calculatedCuisine.join(" ").toLowerCase() 
          : item.calculatedCuisine.toLowerCase();

        return cuisineText.includes(userChoice) || name.includes(userChoice);
      });
    }

    // 2. FILTER BY RATING (Combines with Cuisine filter above)
    if (filters.rating && filters.rating !== "All Ratings") {
      if (filters.rating === "4+ Stars") {
        displayRestaurants = displayRestaurants.filter((item) => item.calculatedRating >= 4.0);
      } else if (filters.rating === "3+ Stars") {
        displayRestaurants = displayRestaurants.filter((item) => item.calculatedRating >= 3.0);
      }
    }

    // 3. SORT LOGIC (Applied on top of filtered results)
    if (filters.sort && filters.sort !== "Sort By") {
      if (filters.sort === "Top Rated") {
        displayRestaurants.sort((a, b) => b.calculatedRating - a.calculatedRating);
      } else if (filters.sort === "Popularity") {
        displayRestaurants.sort((a, b) => b.calculatedPopularity - a.calculatedPopularity);
      }
    }
  }

  return (
    <div className="mt-6">
      {/* ================= SEARCH BAR UI ================= */}
      <div className="mb-6 flex justify-center">
        <form 
          onSubmit={handleCitySubmit} 
          className="flex w-full md:w-1/2 bg-[#111] border border-gray-800 rounded-lg overflow-hidden"
        >
          <input
            type="text"
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
            placeholder="Search restaurants by city (e.g., Patna, Delhi)..."
            className="flex-1 bg-transparent text-white px-4 py-3 outline-none"
          />
          <button 
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 font-semibold transition-all"
          >
            Search
          </button>
        </form>
      </div>

      {/* Error Message Display */}
      {errorMsg && (
        <p className="text-red-500 text-center mb-4">{errorMsg}</p>
      )}

      {loading && (
        <div className="flex justify-center items-center py-20">
          <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/* NO RESTAURANTS MATCHING FILTERS */}
      {!loading && displayRestaurants.length === 0 && !errorMsg && (
        <p className="text-gray-400 text-center py-10">
          No restaurants match your selected filters.
        </p>
      )}

      {/* ================= DESKTOP VIEW ================= */}
      {!loading && displayRestaurants.length > 0 && (
        <div className="hidden md:grid grid-cols-4 gap-5">
          {displayRestaurants.slice(0, visible).map((item, index) => {
            const itemId = item.id || item._id;
            const isFav = favorites.some((fav) => (fav.id || fav._id) === itemId);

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
                    onClick={() => toggleFavorite(item)}
                    className="absolute top-3 right-3"
                  >
                    <img
                      src={isFav ? heartRed : heart}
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
                      ⭐ {item.calculatedRating.toFixed(1)}
                    </span>
                  </div>

                  <p className="text-gray-400 text-sm mt-2 truncate">
                    {Array.isArray(item.calculatedCuisine)
                      ? item.calculatedCuisine.join(", ")
                      : item.calculatedCuisine}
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
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg text-sm font-semibold transition-all duration-300 text-center"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ================= MOBILE VIEW ================= */}
      {!loading && displayRestaurants.length > 0 && (
        <div className="md:hidden flex flex-col gap-4">
          {displayRestaurants.slice(0, visible).map((item, index) => {
            const itemId = item.id || item._id;
            const isFav = favorites.some((fav) => (fav.id || fav._id) === itemId);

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
                    onClick={() => toggleFavorite(item)}
                    className="absolute top-2 right-2"
                  >
                    <img
                      src={isFav ? heartRed : heart}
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
                      ⭐ {item.calculatedRating.toFixed(1)}
                    </span>
                  </div>

                  <p className="text-gray-400 text-xs mt-2 truncate">
                    {Array.isArray(item.calculatedCuisine)
                      ? item.calculatedCuisine.join(", ")
                      : item.calculatedCuisine}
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
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ================= VIEW MORE ================= */}
      {visible < displayRestaurants.length && !loading && (
        <div className="flex justify-center mt-8">
          <button
            onClick={handleViewMore}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
          >
            View More
          </button>
        </div>
      )}
    </div>
  );
};

export default RestaurantCards;