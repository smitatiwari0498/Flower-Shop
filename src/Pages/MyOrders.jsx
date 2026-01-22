import React from "react";

const orders = [
  {
    id: "ORD12345",
    date: "12 Dec 2025",
    status: "Delivered",
    total: "₹2,499",
  },
  {
    id: "ORD12346",
    date: "15 Dec 2025",
    status: "In Progress",
    total: "₹1,199",
  },
];

const MyOrders = () => {
  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-500">You have not placed any orders yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="border border-gray-100 shadow-md rounded-2xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            >
              <div>
                <p className="font-medium">Order ID: {order.id}</p>
                <p className="text-sm text-gray-500">Placed on {order.date}</p>
              </div>

              <div className="flex items-center gap-6">
                <span
                  className={`text-sm font-medium px-3 py-1 rounded-full ${
                    order.status === "Delivered"
                      ? "bg-green-100 text-green-600"
                      : "bg-yellow-100 text-yellow-600"
                  }`}
                >
                  {order.status}
                </span>

                <p className="font-semibold">{order.total}</p>

                <button className="border px-4 py-2 rounded-lg hover:bg-gray-50">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
