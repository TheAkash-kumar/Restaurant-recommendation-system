import React, { useEffect, useState } from "react";
import axios from "axios";

import food1 from "../assets/food1.jpg";
import food2 from "../assets/food2.jpg";
import food3 from "../assets/food3.jpg";
import food4 from "../assets/food4.jpg";

const PopularRestaurants = () => {

  const [restaurants, setRestaurants] = useState([]);

  // LOCAL IMAGES
  const images = [food1, food2, food3, food4];

  const getRestaurants = async () => {

    try {

      const response = await axios.get(

        "https://api.geoapify.com/v2/places?categories=catering.restaurant&filter=circle:86.2029,22.8046,5000&limit=4&apiKey=915e60dd418c4f5e99c8d19000926887"

      );

      setRestaurants(response.data.features);

    } catch (error) {

      console.log("API Error :", error);

    }

  };

  useEffect(() => {
    getRestaurants();
  }, []);

  return (

    <div className="w-full px-2 mt-4">

      {/* TOP HEADING */}
      <div className="flex items-center justify-between mb-3">

        <h1 className="text-white text-xl font-bold">
          Popular Restaurants
        </h1>

        <button className="text-orange-500 text-sm font-semibold hover:text-orange-400">
          View All
        </button>

      </div>

      {/* RESTAURANT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">

        {restaurants.map((item, index) => (

          <div
            key={index}
            className="bg-[#111] border border-gray-800 rounded-lg p-3 hover:bg-[#1a1a1a] transition-all duration-300 cursor-pointer"
          >

            {}
            <img
              src={images[index]}
              alt="restaurant"
              className="w-full h-40 rounded-lg object-cover"
            />

            {}
            <div className="mt-3">

              {}
              <h2 className="text-white font-semibold text-sm">

                {item.properties.name || "Restaurant"}

              </h2>

              {}
              <p className="text-gray-400 text-xs mt-1">

                {item.properties.address_line2 || "Location not available"}

              </p>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

};

export default PopularRestaurants;