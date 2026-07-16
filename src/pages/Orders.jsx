import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import API from "../api/axios";
import Loader from "../components/Loader";

const statusColors = {
  placed: "bg-blue-100 text-blue-600",
  confirmed: "bg-purple-100 text-purple-600",
  packed: "bg-yellow-100 text-yellow-600",
  out_for_delivery: "bg-orange-100 text-orange-600",
  delivered: "bg-green-100 text-green-600",
  cancelled: "bg-red-100 text-red-600",
};

const statusIcons = {
  placed: "📋",
  confirmed: "✅",
  packed: "📦",
  out_for_delivery: "🚚",
  delivered: "🎉",
  cancelled: "❌",
};

const Orders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await API.get("/orders/my");
        setOrders(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (!user) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <p className="text-5xl mb-4">📦</p>
        <p className="text-gray-500 text-lg mb-4">
          Please login to view your orders
        </p>
        <Link
          to="/login"
          className="bg-orange-500 text-white px-6 py-2 rounded-xl font-semibold hover:bg-orange-600 transition"
        >
          Login
        </Link>
      </div>
    );
  }

  if (loading) return <Loader />;

  if (orders.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <p className="text-5xl mb-4">📦</p>
        <p className="text-gray-500 text-lg mb-4">No orders yet</p>
        <Link
          to="/"
          className="bg-orange-500 text-white px-6 py-2 rounded-xl font-semibold hover:bg-orange-600 transition"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">📦 My Orders</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order._id} className="bg-white rounded-2xl shadow-sm p-6">
            
            {/* Order Header */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-4">
              <div>
                <p className="text-xs text-gray-400">Order ID</p>
                <p className="font-mono text-sm text-gray-600 font-bold">
                  #{order._id.slice(-8).toUpperCase()}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Date</p>
                <p className="text-sm text-gray-600">
                  {new Date(order.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Payment</p>
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    order.paymentStatus === "paid"
                      ? "bg-green-100 text-green-600"
                      : order.paymentStatus === "failed"
                        ? "bg-red-100 text-red-600"
                        : "bg-yellow-100 text-yellow-600"
                  }`}
                >
                  {order.paymentStatus.toUpperCase()}
                </span>
              </div>
              <div>
                <p className="text-xs text-gray-400">Status</p>
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded-full ${statusColors[order.orderStatus]}`}
                >
                  {statusIcons[order.orderStatus]}{" "}
                  {order.orderStatus.replace("_", " ").toUpperCase()}
                </span>
              </div>
              <div>
                <p className="text-xs text-gray-400">Total</p>
                <p className="text-lg font-bold text-orange-500">
                  ₹{order.totalAmount}
                </p>
              </div>
            </div>

            {/* Order Progress Bar */}
            <div className="mb-4">
              {(() => {
                const steps = [
                  "placed",
                  "confirmed",
                  "packed",
                  "out_for_delivery",
                  "delivered",
                ];
                const currentIndex = steps.indexOf(order.orderStatus);
                return (
                  <div className="flex items-center gap-1">
                    {steps.map((step, index) => (
                      <div key={step} className="flex items-center flex-1">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                            index <= currentIndex
                              ? "bg-orange-500 text-white"
                              : "bg-gray-200 text-gray-400"
                          }`}
                        >
                          {index < currentIndex ? "✓" : index + 1}
                        </div>
                        {index < steps.length - 1 && (
                          <div
                            className={`h-1 flex-1 mx-1 rounded ${
                              index < currentIndex
                                ? "bg-orange-500"
                                : "bg-gray-200"
                            }`}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                );
              })()}
              <div className="flex justify-between mt-1">
                {["Placed", "Confirmed", "Packed", "On Way", "Delivered"].map(
                  (label) => (
                    <span
                      key={label}
                      className="text-xs text-gray-400 flex-1 text-center"
                    >
                      {label}
                    </span>
                  ),
                )}
              </div>
            </div>

            {/* Order Items */}
            <div className="border-t border-gray-100 pt-4 space-y-3">
              {order.items.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <img
                    src={
                      item.product?.image ||
                      "https://placehold.co/60x60?text=🐓"
                    }
                    alt={item.product?.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-gray-800 text-sm">
                      {item.product?.name || "Product"}
                    </p>
                    <p className="text-gray-400 text-xs">
                      {item.quantity}kg × ₹{item.price}
                    </p>
                  </div>
                  <p className="font-semibold text-gray-700">
                    ₹{(item.quantity * item.price).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            {/* Delivery Info */}
            <div className="border-t border-gray-100 mt-4 pt-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-gray-400 mb-1">
                  📍 Delivery Address
                </p>
                <p className="text-gray-600">
                  {order.deliveryAddress?.street}, {order.deliveryAddress?.city}
                </p>
                <p className="text-gray-600">
                  {order.deliveryAddress?.state} -{" "}
                  {order.deliveryAddress?.pincode}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">🕐 Delivery Slot</p>
                <p className="text-gray-600">{order.deliverySlot}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
