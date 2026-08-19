import React from "react";
import footer_img from "../assets/footer_img.png";

const Footer = () => {
  return (
    <footer className="bg-black mt-10">

      {/* FULL BLACK CONTAINER */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 bg-black">

        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10">

          {/* LEFT IMAGE */}
          <div className="w-full md:w-1/2 h-40 md:h-48 bg-black flex items-center justify-center overflow-hidden rounded-lg">

            <img
              src={footer_img}
              alt="Footer Banner"
              className="w-full h-full object-cover"
            />

          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full md:w-1/2 flex flex-col gap-4 bg-black">

            {/* LOGO + TEXT */}
            <div>

              <h2 className="text-orange-500 font-bold text-2xl">
                TasteFinder
              </h2>

              <p className="text-white text-sm mt-2">
                Smart restaurant recommendation system for discovering
                the best foods and restaurants near you.
              </p>

            </div>

            {/* CONTACT */}
            <div>

              <h3 className="text-white font-semibold text-lg">
                Contact Us
              </h3>

              <p className="text-white text-sm mt-2">
                Email: support@tastefinder.com
              </p>

              <p className="text-white text-sm">
                Phone: +91 123 456 7890
              </p>

              <p className="text-white text-sm">
                Address: India
              </p>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;