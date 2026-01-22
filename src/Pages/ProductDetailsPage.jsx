import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "../assets/asstes";
import Product from "../component/Product";
import NotFoundPage from "./NotFoundPage";
import { IoLeafSharp } from "react-icons/io5";

const ProductDetailsPage = () => {
  const { productid } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const found = products.find((p) => p.id === Number(productid));
    setProduct(found);
  }, [productid]);

  if (!product) {
    return <NotFoundPage />;
  }

  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  const increment = () => setQuantity((prev) => prev + 1);
  const decrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="max-w-6xl mx-auto p-6 mt-6" key={product.id}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="flex flex-col gap-4 m-4">
          <div className="w-[460px] h-[260px] bg-white rounded-xl overflow-hidden ">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-2xl font-bold mb-3">{product.name}</h2>

          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className={
                  i < Math.round(product.rating)
                    ? "text-orange-500"
                    : "text-gray-300"
                }
              >
                ★
              </span>
            ))}
            <span className="ml-2 text-sm text-gray-600">
              {product.rating.toFixed(1)} ({product.reviews} reviews)
            </span>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <IoLeafSharp className="text-green-600" size={20} />
            <p className="text-lg font-medium text-orange-600">
              Plant-Based Healthy Product
            </p>
          </div>

          <div className="mb-4">
            <p className="text-2xl font-bold text-gray-800">₹{product.price}</p>
            <p className="text-sm text-gray-600">Inclusive of all taxes</p>
          </div>

          <div className="inline-flex items-center bg-gray-100 mb-2 border border-black rounded-lg overflow-hidden">
            <button
              onClick={decrement}
              className="px-3 py-1 bg-gray-200 hover:bg-gray-300 font-semibold transition text-sm"
            >
              -
            </button>
            <span className="px-3 py-1 text-base font-medium bg-white">
              {quantity}
            </span>
            <button
              onClick={increment}
              className="px-3 py-1 bg-gray-200 hover:bg-gray-300 font-semibold transition text-sm"
            >
              +
            </button>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <button className="px-3 py-2 bg-orange-600 text-white rounded-lg text-xs font-medium w-full md:w-auto">
              ADD TO CART
            </button>

            <button className="px-6 py-2 border border-gray-300 rounded-lg text-xs font-medium w-full md:w-auto">
              BUY NOW
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-12">
          <h3 className="text-2xl font-semibold mb-6">Related Products</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {related.map((p) => (
              <Product key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailsPage;
