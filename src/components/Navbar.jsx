import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
    setMenuOpen(false);
  };

  return (
    <nav className="bg-orange-500 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-xl font-bold tracking-wide">
          🐓 NatuKodi
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="hover:underline text-sm">Home</Link>
          {user ? (
            <>
              <Link to="/orders" className="hover:underline text-sm">My Orders</Link>
              <Link to="/cart" className="relative text-sm hover:underline">
                🛒
                {cart.items.length > 0 && (
                  <span className="absolute -top-2 -right-3 bg-white text-orange-500 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cart.items.length}
                  </span>
                )}
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="hover:underline text-sm font-semibold">
                  Admin
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="bg-white text-orange-500 px-4 py-1 rounded-full font-semibold hover:bg-orange-100 transition text-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:underline text-sm">Login</Link>
              <Link
                to="/register"
                className="bg-white text-orange-500 px-4 py-1 rounded-full font-semibold hover:bg-orange-100 transition text-sm"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Right Side */}
        <div className="flex items-center gap-3 md:hidden">
          {user && (
            <Link to="/cart" className="relative">
              🛒
              {cart.items.length > 0 && (
                <span className="absolute -top-2 -right-3 bg-white text-orange-500 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.items.length}
                </span>
              )}
            </Link>
          )}
          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white focus:outline-none"
          >
            {menuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-orange-600 px-4 pb-4 space-y-3">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="block text-white py-2 border-b border-orange-400 text-sm"
          >
            🏠 Home
          </Link>

          {user ? (
            <>
              <Link
                to="/orders"
                onClick={() => setMenuOpen(false)}
                className="block text-white py-2 border-b border-orange-400 text-sm"
              >
                📦 My Orders
              </Link>
              <Link
                to="/cart"
                onClick={() => setMenuOpen(false)}
                className="block text-white py-2 border-b border-orange-400 text-sm"
              >
                🛒 Cart {cart.items.length > 0 && `(${cart.items.length})`}
              </Link>
              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="block text-white py-2 border-b border-orange-400 text-sm font-semibold"
                >
                  ⚙️ Admin
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="w-full text-left text-white py-2 text-sm"
              >
                🚪 Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="block text-white py-2 border-b border-orange-400 text-sm"
              >
                🔑 Login
              </Link>
              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="block text-white py-2 text-sm"
              >
                📝 Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;