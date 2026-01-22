import React from "react";
import { products, asstes } from "../assets/asstes.jsx"; 
import { IoMdHeart } from "react-icons/io";
import { IoIosEye } from "react-icons/io";
import Heading from "./Heading.jsx";
import ProductCommingSoon from "./ProductCommingSoon.jsx";



const LatestProducts = () => {

  const today = new Date();
  const fiveDaysAgo = new Date();
  fiveDaysAgo.setDate(today.getDate() - 20);

  // Filter - last 20 day products 
  const recentProducts = products.filter((p) => {
    const productDate = new Date(p.date);
    return productDate >= fiveDaysAgo && productDate <= today;
  });

  //  last 4 products for print
  const showProducts = recentProducts.slice(-5);



  return (
    <section className="py-10 bg-gray-50">
      <Heading value="Latest Products"/>

      <div className="max-w-[800px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-5">
       
        {
          (showProducts.length > 0) ? (showProducts.map((post,index) => (
          <div
            key={post.id || index}
            className="bg-white rounded-md shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
          <div className="flex justify-between items-center text-sm text-gray-500  p-1">
                <div className="flex items-center gap-2">
                  <img
                    src={asstes}
                    alt={post.author}
                    className="w-6 h-6 rounded-full"
                  />
                  <span  className="text-xs">{post.author}</span>
                </div>
                <span className="text-xs">{post.date}</span>
              </div>
            <img
              src={post.image}
              alt={post.name}
              className="w-full h-45 object-cover"
            />
            <div className="p-2">
              

              <h3 className="font-semibold text-gray-800 text-[12px] mb-2">
                {post.name}
              </h3>
              <p className="text-gray-600 text-[10px] mb-4">{post.description}</p>

              <div className="flex justify-between items-center text-sm text-gray-500  ">
                <div className="flex gap-4">
                  <div className="flex items-center gap-1">
                    <IoMdHeart className="w-4 h-4" /> 
                    <span className="text-xs">{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-1">
                     <IoIosEye className="w-4 h-4" />
                    <span className="text-xs">{post.views}</span>
                  </div>
                </div>
                <button className="text-blue-600 hover:underline text-xs">
                  Read more
                </button>
              </div>
            </div>
          </div>
        ))): (<div className="col-span-full flex justify-center">
              <ProductCommingSoon />
            </div>)
        }
      </div>
    </section>
  );
};

export default LatestProducts;
