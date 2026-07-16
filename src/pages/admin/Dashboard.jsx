import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';
import Loader from '../../components/Loader';

const Dashboard = () => {
  const [orders, setOrders]     = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersRes, productsRes] = await Promise.all([
          API.get('/orders'),
          API.get('/products'),
        ]);
        setOrders(ordersRes.data);
        setProducts(productsRes.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loader />;

  const totalRevenue = orders
    .filter(o => o.paymentStatus === 'paid')
    .reduce((acc, o) => acc + o.totalAmount, 0);

  const pendingOrders   = orders.filter(o => o.orderStatus === 'placed').length;
  const deliveredOrders = orders.filter(o => o.orderStatus === 'delivered').length;

  const stats = [
    { label: 'Total Orders',     value: orders.length,      icon: '📦', color: 'bg-blue-50 text-blue-600' },
    { label: 'Total Revenue',    value: `₹${totalRevenue}`, icon: '💰', color: 'bg-green-50 text-green-600' },
    { label: 'Pending Orders',   value: pendingOrders,      icon: '⏳', color: 'bg-yellow-50 text-yellow-600' },
    { label: 'Total Products',   value: products.length,    icon: '🐓', color: 'bg-orange-50 text-orange-600' },
    { label: 'Delivered Orders', value: deliveredOrders,    icon: '✅', color: 'bg-purple-50 text-purple-600' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            🐓 Admin Dashboard
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Welcome back! Here's what's happening today.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/admin/products"
            className="bg-orange-500 text-white px-4 py-2 rounded-xl font-semibold hover:bg-orange-600 transition text-sm"
          >
            Manage Products
          </Link>
          <Link
            to="/admin/orders"
            className="bg-gray-800 text-white px-4 py-2 rounded-xl font-semibold hover:bg-gray-700 transition text-sm"
          >
            Manage Orders
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className={`rounded-2xl p-4 ${stat.color} bg-opacity-50`}>
            <p className="text-3xl mb-2">{stat.icon}</p>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-sm font-medium mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800">Recent Orders</h2>
          <Link
            to="/admin/orders"
            className="text-orange-500 text-sm hover:underline"
          >
            View All →
          </Link>
        </div>

         {/* Wrap table in scrollable div */}
        <div className="overflow-x-auto -mx-6 px-6">
            <table className="w-full text-sm min-w-[600px]">
            <thead>
              <tr className="text-left text-gray-400 border-b border-gray-100">
                <th className="pb-3">Order ID</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">Payment</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {orders.slice(0, 5).map((order) => (
                <tr key={order._id} className="hover:bg-gray-50">
                  <td className="py-3 font-mono text-xs">
                    #{order._id.slice(-8).toUpperCase()}
                  </td>
                  <td className="py-3">
                    <p className="font-medium text-gray-800">
                      {order.user?.name}
                    </p>
                    <p className="text-gray-400 text-xs">
                      {order.user?.email}
                    </p>
                  </td>
                  <td className="py-3 font-semibold text-orange-500">
                    ₹{order.totalAmount}
                  </td>
                  <td className="py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      order.paymentStatus === 'paid'
                        ? 'bg-green-100 text-green-600'
                        : order.paymentStatus === 'failed'
                        ? 'bg-red-100 text-red-600'
                        : 'bg-yellow-100 text-yellow-600'
                    }`}>
                      {order.paymentStatus.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3">
                    <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-600">
                      {order.orderStatus.replace('_', ' ').toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 text-gray-400 text-xs">
                    {new Date(order.createdAt).toLocaleDateString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Products Overview */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800">Products Overview</h2>
          <Link
            to="/admin/products"
            className="text-orange-500 text-sm hover:underline"
          >
            Manage →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <div key={product._id} className="border border-gray-100 rounded-xl p-3">
              <img
                src={product.image || 'https://placehold.co/100x80?text=🐓'}
                alt={product.name}
                className="w-full h-20 object-cover rounded-lg mb-2"
              />
              <p className="font-semibold text-gray-800 text-sm line-clamp-1">
                {product.name}
              </p>
              <p className="text-orange-500 font-bold text-sm">
                ₹{product.pricePerKg}
              </p>
              <p className="text-gray-400 text-xs mt-1">
                Stock: {product.stock}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;