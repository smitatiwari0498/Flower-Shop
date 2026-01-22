import React from "react";
import { FaShoppingCart, FaRegHeart, FaHeart   } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import { useWishlist } from "../Context/WishlistContext";

const Product = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist, removeFromWishlist } = useWishlist();

  const handleClick = () => {
    navigate(`/product/${product.id}`);
  };

  const inWishlist = isInWishlist(product.id);

  return (
    <div className="bg-white -z-10   rounded-lg shadow-md overflow-hidden w-full sm:w-56 p-4 mx-auto relative">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover rounded-xl cursor-pointer"
        onClick={handleClick}
      />

      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          inWishlist
            ? removeFromWishlist(product.id)
            : addToWishlist(product);
        }}
        className="absolute top-5 right-6 text-xl text-gray-400 hover:text-red-600 transition-colors"
      >
        {inWishlist ? <FaHeart  style={{"color":"red"}}  /> : <FaHeart   />}
      </button>

      <div className="mt-2">
        <h3 className="text-xs text-left font-semibold text-gray-800">
          {product.name}
        </h3>
        <div className="flex items-center justify-between mt-5">
          <p className="text-gray-400 text-[10px] font-semibold">
            ₹{product.price}
          </p>
          <button
            onClick={() => addToCart(product)}
            className="text-orange-500 hover:text-orange-600 transition-colors flex items-center gap-1 text-[10px] font-medium"
          >
            <FaShoppingCart />
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
