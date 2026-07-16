import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import Loader from "../components/Loader";
import toast from "react-hot-toast";

const Cart = () => {
  const { cart, loading, updateCart, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <p className="text-5xl mb-4">🛒</p>
        <p className="text-gray-500 text-lg mb-4">
          Please login to view your cart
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

  if (cart.items.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <p className="text-5xl mb-4">🛒</p>
        <p className="text-gray-500 text-lg mb-4">Your cart is empty</p>
        <Link
          to="/"
          className="bg-orange-500 text-white px-6 py-2 rounded-xl font-semibold hover:bg-orange-600 transition"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  const handleQuantityChange = async (productId, newQty) => {
    if (newQty < 0.5) {
      await removeFromCart(productId);
      toast.success("Item removed from cart");
      return;
    }
    await updateCart(productId, newQty);
  };

  const handleRemove = async (productId) => {
    await removeFromCart(productId);
    toast.success("Item removed from cart");
  };

  const handleClear = async () => {
    await clearCart();
    toast.success("Cart cleared");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">🛒 Your Cart</h1>
        <button
          onClick={handleClear}
          className="text-sm text-red-500 hover:underline"
        >
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cart Items */}
        {cart.items.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-2xl shadow-sm p-4 flex flex-col sm:flex-row gap-4"
          >
            {/* Top Row on mobile */}
            <div className="flex gap-3 flex-1">
              <img
                src={
                  item.product?.image || "https://placehold.co/100x100?text=🐓"
                }
                alt={item.product?.name}
                className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl flex-shrink-0"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 text-sm">
                  {item.product?.name}
                </h3>
                <p className="text-orange-500 font-medium text-sm">
                  ₹{item.price}/kg
                </p>
                {/* Quantity Controls */}
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() =>
                      handleQuantityChange(
                        item.product._id,
                        +(item.quantity - 0.5).toFixed(1),
                      )
                    }
                    className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 font-bold hover:bg-orange-200 transition"
                  >
                    −
                  </button>
                  <span className="font-semibold text-gray-700 w-12 text-center text-sm">
                    {item.quantity}kg
                  </span>
                  <button
                    onClick={() =>
                      handleQuantityChange(
                        item.product._id,
                        +(item.quantity + 0.5).toFixed(1),
                      )
                    }
                    className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 font-bold hover:bg-orange-200 transition"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Price + Remove */}
            <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2">
              <p className="font-bold text-gray-800">
                ₹{(item.price * item.quantity).toFixed(2)}
              </p>
              <button
                onClick={() => handleRemove(item.product._id)}
                className="text-red-400 text-xs hover:text-red-600 transition"
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        {/* Order Summary */}
        <div className="bg-white rounded-2xl shadow-sm p-6 h-fit">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Order Summary
          </h2>

          <div className="space-y-2 text-sm text-gray-600">
            {cart.items.map((item) => (
              <div key={item._id} className="flex justify-between">
                <span>
                  {item.product?.name} ({item.quantity}kg)
                </span>
                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 mt-4 pt-4">
            <div className="flex justify-between font-bold text-gray-800 text-lg">
              <span>Total</span>
              <span className="text-orange-500">₹{cart.total?.toFixed(2)}</span>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              Delivery charges calculated at checkout
            </p>
          </div>

          <button
            onClick={() => navigate("/checkout")}
            className="mt-6 w-full bg-orange-500 text-white py-3 rounded-xl font-semibold hover:bg-orange-600 transition text-lg"
          >
            Proceed to Checkout →
          </button>

          <Link
            to="/"
            className="mt-3 block text-center text-orange-500 hover:underline text-sm"
          >
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
