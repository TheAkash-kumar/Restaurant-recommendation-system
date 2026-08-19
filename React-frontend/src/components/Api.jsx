import axios from "axios";
import React, { useEffect, useState } from "react";


const Api = () => {
  const [data, setdata] = useState([]);
  const [visibleCount, setVisibleCount] = useState(4);

  const getdata = async () => {
    const response = await axios.get("https://picsum.photos/v2/list");
    setdata(response.data);
  };

  useEffect(() => {
    getdata();
  }, []);

  return (
    <div>
      {/* Heading */}
   <div
  id="callbutton"
  onClick={getdata}
  className="relative px-4 py-6 m-1 bg-white shadow-md text-center cursor-pointer border-b border-gray-100 hover:bg-gray-100"
>
        <h1 className="text-2xl md:text-3xl font-bold text-blue-500 uppercase hover:text-blue-700">
          Explore Featured Items
        </h1>
        <div className="w-24 h-1 bg-blue-600 mx-auto mt-2 rounded"></div>

           <div
  className="absolute top-2 right-2 md:top-6 md:right-5 
w-7 h-7 md:w-10 md:h-10 bg-white rounded-full shadow 
cursor-pointer flex items-center justify-center
transition-transform duration-150
hover:scale-100 active:scale-90 active:shadow-inner"
>
                  <img src={menu} alt="" />
                </div>
      </div>

      {/* Cards Section */}
      <div
        id="datapart"
        className="p-4 bg-gray-200 mt-2 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
      >
        {data.slice(0, visibleCount).map((elem, idx) => {
          return (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-36 md:h-40">
                <img
                  src={elem.download_url}
                  alt="product"
                  className="w-full h-full object-cover"
                />

                {/* top-right small box */}
                <div
                  className="absolute top-2 right-2 w-7 h-7 bg-white rounded-full shadow 
cursor-pointer flex items-center justify-center
transition-transform duration-150
hover:scale-100 active:scale-90 active:shadow-inner"
                >
                  <img src={pen} alt="" />
                </div>
              </div>

              {/* Content */}
              <div className="p-3">
                <h1 className="text-[15px] font-semibold text-gray-800">
                  Electric
                </h1>

                <p className="text-[12px] text-gray-500">sub heading stars</p>

                {/* Stars */}
                <div className="text-yellow-400 text-xs mt-1">★★★★★</div>

                {/* Button */}
                <button className="w-full mt-3 bg-blue-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 active:scale-95 transition">
                  View More
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {}
      <div className="p-4 bg-gray-300 text-center">
        {visibleCount < 8 && (
          <button
            onClick={() => setVisibleCount(8)}
            className="px-6 py-2 border border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition"
          >
            View All
          </button>
        )}
      </div>
    </div>
  );
};

export default Api;
