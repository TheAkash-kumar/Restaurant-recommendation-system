import React, { useState, useEffect } from "react";

import banner1 from "../assets/banner1.png";
import banner2 from "../assets/banner2.png";

const HeroSection = () => {
  const images = [banner1,banner2];

  const [current, setCurrent] = useState(0);

  // Auto slide every 3 sec
  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="w-full px-2 mt-2">
      
      {/* Banner Container */}
      <div className="relative w-full h-[150px] sm:h-[200px] md:h-[250px] lg:h-[250px] overflow-hidden rounded-md bg-white shadow-sm">

        {/* Sliding Images */}
        <div
          className="flex h-full transition-transform duration-1000 ease-in-out"
          style={{
            transform: `translateX(-${current * 100}%)`,
          }}
        >
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="banner"
              className="w-full h-full object-cover object-[center_50%] flex-shrink-0"
            />
          ))}
        </div>

      </div>
    </div>
  );
};

export default HeroSection;