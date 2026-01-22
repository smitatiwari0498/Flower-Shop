import React from "react";
import { products } from "../assets/asstes";
import Product from "./Product";
import Heading from "./Heading";

const BestSeller = () => {
  // Top rated products (rating >= 4.7)
  const bestSellers = products.filter((item) => item.rating >= 4.7);
  console.log(bestSellers);

  return (
    <section className="py-10 ">
      <div className="max-w-6xl mx-auto px-4">
        <Heading value="Best selers" />
      </div>

      <div className="text-center mb-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mx-20">
          {bestSellers.map((product,index) => (
            <Product product={product} key={product.key || index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSeller;
