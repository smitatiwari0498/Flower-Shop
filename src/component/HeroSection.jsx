import React from "react";
import { products } from "../assets/asstes";

const HeroSection = () => {

  return (
    <section className="bg-gray-50 py-12 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-10">
      {/* Left Section */}
      <div className="md:w-1/2 text-center md:text-left">
        <h1 className="text-4xl sm:text-5xl font-semibold text-gray-800 mb-4">
          Flowers,{" "}
          <span role="img" aria-label="sunflower">
            🌻
          </span>
          <br />
          what the world needs
        </h1>
        <p className="text-gray-500 mb-6 text-sm sm:text-base">
          Browse between hundreds of flowers
        </p>
        <button className="bg-orange-400 hover:bg-orange-500 text-white px-6 py-2 rounded-md transition">
          Browse
        </button>
      </div>

      {/*Right Section */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:w-1/2">
        {products.slice(0,6).map((product, index) => (
          <img
            key={product.id || index}
            src={product.image}
            alt={product.name}
            className="rounded-xl object-cover w-full h-40 sm:h-40 md:h-40 shadow-sm hover:scale-105 transition-transform duration-300"
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
