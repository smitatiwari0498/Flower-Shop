import React from "react";
import { Link } from "react-router-dom";

const cancelledOrder = {
  orderId: "ORD78910",
  cancelledOn: "18 Dec 2025",
  reason: "Changed my mind",
  refundStatus: "Refund Initiated",
  refundAmount: "₹1,499",
  paymentMethod: "UPI",
  items: [
    {
    id: 6,
    title: "How To Build A DIY Flower Bouquet",
    date: "Nov 15, 2025",
    desc: "Creating your own bouquet isn’t as hard as it seems.Follow these beginner steps to design a simple, beautiful arrangement at home. A great skill for gifting or décor.",
    image: "https://images.unsplash.com/photo-1674483598316-d5142947c748?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8SG93JTIwVG8lMjBCdWlsZCUyMEElMjBESVklMjBGbG93ZXIlMjBCb3VxdWV0fGVufDB8fDB8fHww"
    }
  ],
};

const CancelledOrderDetails = () => {
  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="mb-6">
        <Link to="/myOrders" className="text-blue-600 hover:underline underline-offset-4">
          ← Back to My Orders
        </Link>
      </div>

      <h1 className="text-2xl font-semibold mb-4">Cancelled Order Details</h1>

      {/* Order Info */}
      <div className="bg-white rounded-2xl shadow p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <p><span className="font-medium">Order ID:</span> {cancelledOrder.orderId}</p>
          <p><span className="font-medium">Cancelled On:</span> {cancelledOrder.cancelledOn}</p>
          <p><span className="font-medium">Reason:</span> {cancelledOrder.reason}</p>
          <p><span className="font-medium">Refund Status:</span> {cancelledOrder.refundStatus}</p>
          <p><span className="font-medium">Refund Amount:</span> {cancelledOrder.refundAmount}</p>
          <p><span className="font-medium">Payment Method:</span> {cancelledOrder.paymentMethod}</p>
        </div>
      </div>

      {/* Product Details */}
      <div className="bg-white rounded-2xl shadow p-5">
        <h2 className="text-lg font-semibold mb-4">Cancelled Items</h2>

        {cancelledOrder.items.map((item) => (
          <div key={item.id} className="flex items-center gap-4 border-b last:border-b-0 py-4">
            <img src={item.image} alt={item.title} className="w-20 h-20 rounded-lg object-cover" />

            <div className="flex-1">
              <p className="font-medium">{item.title}</p>
              <p className="text-sm text-gray-500">Qty: {item.qty}</p>
            </div>

            <p className="font-semibold">{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CancelledOrderDetails;