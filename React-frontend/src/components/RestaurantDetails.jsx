
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const RestaurantDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // State se restaurant ka data aur image nikal rahe hain
  const restaurant = location.state?.restaurant;
  const image = location.state?.image;

  if (!restaurant) {
    return (
      <div className="p-6 text-white flex justify-center items-center h-[50vh]">
        <h2 className="text-xl font-bold">No Restaurant Data Found</h2>
      </div>
    );
  }

  
  const resName = restaurant.name || "Unknown Restaurant";
  const resRating = restaurant.rating || "4.5"; // Agar rating na ho toh default 4.5
  const resCuisine = restaurant.cuisine ? restaurant.cuisine.join(", ") : "Multi-Cuisine";
  const resAddress = restaurant.address || "Location not available";

  return (
    <div className="w-full px-3 md:px-6 py-6">
      {}
      <button
        onClick={() => navigate(-1)}
        className="mb-5 bg-[#111] border border-gray-800 px-4 py-2 rounded-lg text-white hover:bg-gray-800 transition"
      >
        ← Back
      </button>

      {}
      <div className="grid md:grid-cols-2 gap-6">
        {}
        <div>
          <img
            src={image || "https://picsum.photos/400"}
            alt={resName}
            className="w-full h-[300px] md:h-[450px] object-cover rounded-2xl border border-gray-800"
          />
        </div>

        {}
        <div>
          <h1 className="text-3xl font-bold text-white">
            {resName}
          </h1>

          <p className="text-orange-500 mt-2">
            ⭐ {resRating} Rating
          </p>

          <p className="text-gray-400 mt-2 capitalize">
            {resCuisine}
          </p>

          <p className="text-gray-500 mt-2">
            {resAddress}
          </p>

          <p className="text-gray-400 mt-5 leading-relaxed">
            Discover one of the recommended restaurants in your area. Enjoy delicious food, quality service and a comfortable dining experience.
          </p>

          <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-all">
            ❤️ Add To Favorites
          </button>
        </div>
      </div>

      {}
      <div className="mt-8 bg-[#111] border border-gray-800 rounded-2xl p-5">
        <h2 className="text-xl font-bold text-white mb-4">
          Overview
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <p className="text-gray-500">Average Cost</p>
            <p className="text-white">₹800 for two</p>
          </div>
          <div>
            <p className="text-gray-500">Timing</p>
            <p className="text-white">10:00 AM - 11:00 PM</p>
          </div>
          <div>
            <p className="text-gray-500">Phone</p>
            <p className="text-white">98XXX XXXXX</p>
          </div>
          <div>
            <p className="text-gray-500">Website</p>
            <p className="text-white">www.restaurant.com</p>
          </div>
        </div>

        <div className="mt-5">
          <p className="text-gray-500 mb-2">Popular Dishes</p>
          <div className="flex flex-wrap gap-2">
            <span className="bg-orange-500 px-3 py-1 rounded-full text-sm">Pizza</span>
            <span className="bg-orange-500 px-3 py-1 rounded-full text-sm">Burger</span>
            <span className="bg-orange-500 px-3 py-1 rounded-full text-sm">Pasta</span>
          </div>
        </div>
      </div>

      {}
      <div className="mt-8 bg-[#111] border border-gray-800 rounded-2xl p-5">
        <h2 className="text-xl font-bold text-white mb-4">
          Add Review
        </h2>
        <textarea
          placeholder="Write your review..."
          className="w-full h-32 bg-black border border-gray-800 rounded-lg p-3 outline-none text-white focus:border-orange-500 transition-colors"
        />
        <input type="file" className="mt-4 text-gray-400" />
        <button className="mt-4 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-all">
          Submit Review
        </button>
      </div>

      {}
      <div className="mt-8 mb-10">
        <h2 className="text-xl font-bold text-white mb-4">
          What People Say
        </h2>
        <div className="bg-[#111] border border-gray-800 rounded-2xl p-5">
          <h3 className="text-white font-semibold">Rahul Sharma</h3>
          <p className="text-orange-500 mt-1">⭐⭐⭐⭐⭐</p>
          <p className="text-gray-400 mt-2">
            Amazing food and quick service. Would definitely visit again.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetails;