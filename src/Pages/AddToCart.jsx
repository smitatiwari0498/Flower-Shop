import React from "react";
import { useCart } from "../Context/CartContext";

const AddToCart = () => {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeFromCart,
    totalAmount,
  } = useCart();

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-orange-500 mb-10">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <p className="text-center text-gray-600">
            Your cart is empty 🌸
          </p>
        ) : (
          <>
         
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-2xl shadow"
                >
                  <div className="flex items-center gap-6">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-xl"
                    />
                    <div>
                      <h2 className="text-xl font-semibold text-orange-400">
                        {item.name}
                      </h2>
                      <p className="text-gray-600">₹{item.price}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mt-4 md:mt-0">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="px-3 py-1 bg-gray-200 rounded"
                    >
                      -
                    </button>
                    <span className="font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => increaseQty(item.id)}
                      className="px-3 py-1 bg-gray-200 rounded"
                    >
                      +
                    </button>
                  </div>

                  <div className="flex items-center gap-6 mt-4 md:mt-0">
                    <p className="font-semibold text-gray-800">
                      ₹{item.price * item.quantity}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-600"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 bg-white p-6 rounded-2xl shadow">
              <div className="flex justify-between text-lg font-semibold mb-4">
                <span>Total</span>
                <span>₹{totalAmount}</span>
              </div>
              <button className="w-full bg-orange-500 text-white py-3 rounded-xl hover:bg-orange-600">
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AddToCart;
