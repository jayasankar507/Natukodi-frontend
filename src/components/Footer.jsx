const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

          {/* Brand */}
          <div>
            <h2 className="text-xl font-bold text-orange-400 mb-2">🐓 NatuKodi</h2>
            <p className="text-gray-400 text-sm">
              Fresh farm-raised country chicken delivered to your doorstep in Visakhapatnam.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-2 text-orange-400">Quick Links</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li><a href="/" className="hover:text-white transition">Home</a></li>
              <li><a href="/cart" className="hover:text-white transition">Cart</a></li>
              <li><a href="/orders" className="hover:text-white transition">My Orders</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-2 text-orange-400">Contact</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>📍 Uddandapuram, Andhra Pradesh</li>
              <li>📞 +91 88867 70833</li>
              <li>✉️ natukodifarmsudp@gmail.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-6 pt-4 text-center text-gray-500 text-sm">
          © 2026 NatuKodi. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;