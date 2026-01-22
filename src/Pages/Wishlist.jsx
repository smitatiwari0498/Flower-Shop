import React from "react";
import { useWishlist } from "../Context/WishlistContext";
import { useCart } from "../Context/CartContext";
import { FaHeartBroken, FaShoppingCart } from "react-icons/fa";

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-orange-500 mb-10">
          My Wishlist
        </h1>

        {wishlistItems.length === 0 ? (
          <div className="text-center text-gray-600">
            <p className="text-lg mb-2">Your wishlist is empty 🌸</p>
            <p className="text-sm">Save your favorite flowers here</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlistItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow p-4 flex flex-col"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-40 w-full object-cover rounded-xl"
                />

                <div className="mt-3 flex-1">
                  <h3 className="text-sm font-semibold text-gray-800">
                    {item.name}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">₹{item.price}</p>
                </div>

                <div className="flex gap-2 mt-4">
                  <button
                   onClick={() => addToCart(item)}
                    className="flex-1 flex items-center justify-center gap-2 bg-orange-500 text-white py-2 rounded-xl hover:bg-orange-600 text-sm"
                  >
                    <FaShoppingCart />
                    Add to Cart
                  </button>

                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="flex items-center justify-center bg-gray-200 text-gray-600 px-3 rounded-xl hover:bg-gray-300"
                  >
                    <FaHeartBroken />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
