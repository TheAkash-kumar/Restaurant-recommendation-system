import React, { useState } from "react";
import RestaurantCards from "./RestaurantCards";

const Restaurants = () => {
  // MOBILE FILTER DROPDOWN TOGGLE
  const [showFilters, setShowFilters] = useState(false);

  // SELECT INPUT STATES
  const [selectedCuisine, setSelectedCuisine] = useState("All Cuisines");
  const [selectedRating, setSelectedRating] = useState("All Ratings");
  const [selectedSort, setSelectedSort] = useState("Sort By");

  // APPLIED FILTERS STATE (Passed to RestaurantCards)
  const [appliedFilters, setAppliedFilters] = useState({
    cuisine: "All Cuisines",
    rating: "All Ratings",
    sort: "Sort By",
  });

  // APPLY BUTTON HANDLER
  const handleApplyFilters = () => {
    setAppliedFilters({
      cuisine: selectedCuisine,
      rating: selectedRating,
      sort: selectedSort,
    });
  };

  return (
    <div className="w-full px-3 md:px-6 mt-4 overflow-hidden">
      {/* ================= HEADING ================= */}
      <h1 className="text-white text-2xl md:text-3xl font-bold">
        All Restaurants
      </h1>

      <p className="text-gray-400 text-sm mt-1">
        Explore the best restaurants around you
      </p>

      {/* ================= FILTER SECTION ================= */}
      <div className="mt-5">
        {/* ================= MOBILE FILTER TOP ================= */}
        <div className="flex items-center justify-between md:hidden gap-3">
          {}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="bg-[#111] text-white border border-gray-800 rounded-lg px-4 py-3 flex items-center justify-center gap-2 w-1/2"
          >
            ☰ Filter
          </button>

          {}
          <button
            onClick={handleApplyFilters}
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-3 rounded-lg font-semibold transition-all duration-300 w-1/2"
          >
            Apply
          </button>
        </div>

        {/* ================= MOBILE DROPDOWN ================= */}
        {showFilters && (
          <div className="flex flex-col gap-3 mt-3 md:hidden w-full">
            {}
            <select
              value={selectedCuisine}
              onChange={(e) => setSelectedCuisine(e.target.value)}
              className="w-full bg-[#111] text-white border border-gray-800 rounded-lg px-4 py-3 outline-none text-sm"
            >
              <option>All Cuisines</option>
              <option>Indian</option>
              <option>Chinese</option>
              <option>Pizza</option>
              <option>Burger</option>
            </select>

            {}
            <select
              value={selectedRating}
              onChange={(e) => setSelectedRating(e.target.value)}
              className="w-full bg-[#111] text-white border border-gray-800 rounded-lg px-4 py-3 outline-none text-sm"
            >
              <option>All Ratings</option>
              <option>4+ Stars</option>
              <option>3+ Stars</option>
            </select>

            {}
            <select
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
              className="w-full bg-[#111] text-white border border-gray-800 rounded-lg px-4 py-3 outline-none text-sm"
            >
              <option>Sort By</option>
              <option>Popularity</option>
              <option>Top Rated</option>
            </select>
          </div>
        )}

        {/* ================= DESKTOP FILTER ================= */}
        <div className="hidden md:flex md:items-center gap-3">
          {}
          <select
            value={selectedCuisine}
            onChange={(e) => setSelectedCuisine(e.target.value)}
            className="bg-[#111] text-white border border-gray-800 rounded-lg px-4 py-3 outline-none w-[200px]"
          >
            <option>All Cuisines</option>
            <option>Indian</option>
            <option>Chinese</option>
            <option>Pizza</option>
            <option>Burger</option>
          </select>

          {}
          <select
            value={selectedRating}
            onChange={(e) => setSelectedRating(e.target.value)}
            className="bg-[#111] text-white border border-gray-800 rounded-lg px-4 py-3 outline-none w-[200px]"
          >
            <option>All Ratings</option>
            <option>4+ Stars</option>
            <option>3+ Stars</option>
          </select>

          {}
          <select
            value={selectedSort}
            onChange={(e) => setSelectedSort(e.target.value)}
            className="bg-[#111] text-white border border-gray-800 rounded-lg px-4 py-3 outline-none w-[200px]"
          >
            <option>Sort By</option>
            <option>Popularity</option>
            <option>Top Rated</option>
          </select>

          {}
          <button
            onClick={handleApplyFilters}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold ml-auto transition-all duration-300"
          >
            Apply Filters
          </button>
        </div>
      </div>

      {/* ================= RESTAURANT API SECTION ================= */}
      <div className="mt-6">
        <RestaurantCards filters={appliedFilters} />
      </div>
    </div>
  );
};

export default Restaurants;