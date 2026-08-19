import React from "react";
import { Link } from "react-router-dom";
import pizza from "../assets/pizza.png";
import indian from "../assets/indian.png";
import chinese from "../assets/chinese.png";
import nonveg from "../assets/nonveg.png";
import ice from "../assets/ice.png";
import desert from "../assets/desert.png";

const Category = () => {
  return (
    <div className="w-full px-2 mt-2">
      {}
      <h1 className="text-white text-xl font-bold mb-2">Categories</h1>

      {}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
        {}
        <Link
          to="/restaurants"
          state={{ searchQuery: "pizza" }}
          className="bg-[#111] hover:bg-[#1a1a1a] border border-gray-800 rounded-lg p-3 flex flex-col items-center justify-center cursor-pointer transition-all duration-300"
        >
          <img src={pizza} alt="Pizza" className="w-12 h-12 object-contain" />
          <p className="text-white text-sm mt-2">Pizza</p>
        </Link>

        {}
        <Link
          to="/restaurants"
          state={{ searchQuery: "indian" }}
          className="bg-[#111] hover:bg-[#1a1a1a] border border-gray-800 rounded-lg p-3 flex flex-col items-center justify-center cursor-pointer transition-all duration-300"
        >
          <img src={indian} alt="Indian" className="w-12 h-12 object-contain" />
          <p className="text-white text-sm mt-2">Indian</p>
        </Link>

        {}
        <Link
          to="/restaurants"
          state={{ searchQuery: "chinese" }}
          className="bg-[#111] hover:bg-[#1a1a1a] border border-gray-800 rounded-lg p-3 flex flex-col items-center justify-center cursor-pointer transition-all duration-300"
        >
          <img
            src={chinese}
            alt="Chinese"
            className="w-12 h-12 object-contain"
          />
          <p className="text-white text-sm mt-2">Chinese</p>
        </Link>

        {}
        <Link
          to="/restaurants"
          state={{ searchQuery: "chicken" }}
          className="bg-[#111] hover:bg-[#1a1a1a] border border-gray-800 rounded-lg p-3 flex flex-col items-center justify-center cursor-pointer transition-all duration-300"
        >
          <img src={nonveg} alt="Non-Veg" className="w-12 h-12 object-contain" />
          <p className="text-white text-sm mt-2">Non-Veg</p>
        </Link>

        {}
        <Link
          to="/restaurants"
          state={{ searchQuery: "coffee" }}
          className="bg-[#111] hover:bg-[#1a1a1a] border border-gray-800 rounded-lg p-3 flex flex-col items-center justify-center cursor-pointer transition-all duration-300"
        >
          <img src={ice} alt="Drink" className="w-12 h-12 object-contain" />
          <p className="text-white text-sm mt-2">Drink</p>
        </Link>

        {}
        <Link
          to="/restaurants"
          state={{ searchQuery: "dessert" }}
          className="bg-[#111] hover:bg-[#1a1a1a] border border-gray-800 rounded-lg p-3 flex flex-col items-center justify-center cursor-pointer transition-all duration-300"
        >
          <img src={desert} alt="Dessert" className="w-12 h-12 object-contain" />
          <p className="text-white text-sm mt-2">Dessert</p>
        </Link>
      </div>
    </div>
  );
};

export default Category;