import { useState, useEffect } from "react";
import API from "../../api/axios";
import Loader from "../../components/Loader";
import toast from "react-hot-toast";

const statusColors = {
  placed: "bg-blue-100 text-blue-600",
  confirmed: "bg-purple-100 text-purple-600",
  packed: "bg-yellow-100 text-yellow-600",
  out_for_delivery: "bg-orange-100 text-orange-600",
  delivered: "bg-green-100 text-green-600",
  cancelled: "bg-red-100 text-red-600",
};

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const fetchOrders = async () => {
    try {
      const { data } = await API.get("/orders");
      setOrders(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await API.put(`/orders/${orderId}/status`, { orderStatus: newStatus });
      toast.success("Order status updated!");
      fetchOrders();
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const statuses = [
    "all",
    "placed",
    "confirmed",
    "packed",
    "out_for_delivery",
    "delivered",
    "cancelled",
  ];

  const filtered =
    filter === "all" ? orders : orders.filter((o) => o.orderStatus === filter);

  if (loading) return <Loader />;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        📦 Manage Orders
      </h1>

      {/* Filter Tabs — scrollable on mobile */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition capitalize whitespace-nowrap ${
              filter === s
                ? "bg-orange-500 text-white"
                : "bg-white text-gray-600 border border-gray-300 hover:border-orange-400"
            }`}
          >
            {s.replace("_", " ")}
            {s === "all"
              ? ` (${orders.length})`
              : ` (${orders.filter((o) => o.orderStatus === s).length})`}
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl">
            <p className="text-4xl mb-3">📦</p>
            <p className="text-gray-400">No orders found</p>
          </div>
        ) : (
          filtered.map((order) => (
            <div key={order._id} className="bg-white rounded-2xl shadow-sm p-5">
              {/* Order Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <p className="font-mono text-sm font-bold text-gray-700">
                    #{order._id.slice(-8).toUpperCase()}
                  </p>
                  <p className="text-gray-500 text-xs mt-0.5">
                    {new Date(order.createdAt).toLocaleString("en-IN")}
                  </p>
                </div>

                {/* Customer */}
                <div>
                  <p className="font-semibold text-gray-800 text-sm">
                    {order.user?.name}
                  </p>
                  <p className="text-gray-400 text-xs">{order.user?.email}</p>
                  <p className="text-gray-400 text-xs">{order.user?.phone}</p>
                </div>

                {/* Total */}
                <div className="text-right">
                  <p className="text-xl font-bold text-orange-500">
                    ₹{order.totalAmount}
                  </p>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      order.paymentStatus === "paid"
                        ? "bg-green-100 text-green-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    {order.paymentStatus.toUpperCase()}
                  </span>
                </div>

                {/* Status Updater */}
                <div>
                  <p className="text-xs text-gray-400 mb-1">Update Status</p>
                  <select
                    value={order.orderStatus}
                    onChange={(e) =>
                      handleStatusChange(order._id, e.target.value)
                    }
                    className={`text-xs font-semibold px-3 py-1.5 rounded-lg border-0 cursor-pointer ${statusColors[order.orderStatus]}`}
                  >
                    <option value="placed">📋 Placed</option>
                    <option value="confirmed">✅ Confirmed</option>
                    <option value="packed">📦 Packed</option>
                    <option value="out_for_delivery">
                      🚚 Out for Delivery
                    </option>
                    <option value="delivered">🎉 Delivered</option>
                    <option value="cancelled">❌ Cancelled</option>
                  </select>
                </div>
              </div>

              {/* Order Items */}
              <div className="border-t border-gray-100 pt-3 space-y-2">
                {order.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <img
                      src={
                        item.product?.image ||
                        "https://placehold.co/40x40?text=🐓"
                      }
                      alt={item.product?.name}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <span className="flex-1 text-gray-700">
                      {item.product?.name}
                    </span>
                    <span className="text-gray-400">
                      {item.quantity}kg × ₹{item.pricePerKg}/kg
                    </span>
                    <span className="font-semibold text-gray-700">
                      ₹{(item.quantity * item.pricePerKg).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Delivery Info */}
              <div className="border-t border-gray-100 mt-3 pt-3 flex flex-wrap gap-4 text-xs text-gray-500">
                <span>
                  📍 {order.deliveryAddress?.street},{" "}
                  {order.deliveryAddress?.city} -{" "}
                  {order.deliveryAddress?.pincode}
                </span>
                <span>🕐 {order.deliverySlot}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ManageOrders;
