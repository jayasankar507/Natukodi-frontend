import { useState, useEffect } from "react";
import API from "../api/axios";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = [
    "All",
    "Chicken",
    "Eggs",
    "Combo",
    "Fighting Cocks",
    "Country Chicks",
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await API.get("/products");
        setProducts(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Filter by category and search
  const filtered = products.filter((p) => {
    const matchCategory = category === "All" || p.category === category;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-400 rounded-3xl p-8 mb-8 text-white text-center shadow-lg">
        <h1 className="text-4xl font-bold mb-2">🐓 Fresh Country Chicken</h1>
        <p className="text-lg opacity-90">
          Farm fresh నాటుకోడి delivered to your doorstep
        </p>
        <p className="text-sm opacity-75 mt-1">
          Visakhapatnam's finest free-range country chicken
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="🔍 Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 shadow-sm"
        />
      </div>
      {/* Category Filter — scrollable on mobile */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full font-semibold transition whitespace-nowrap text-sm ${
              category === cat
                ? "bg-orange-500 text-white shadow-md"
                : "bg-white text-gray-600 border border-gray-300 hover:border-orange-400"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      {loading ? (
        <Loader />
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">🐓</p>
          <p className="text-gray-500 text-lg">No products found</p>
        </div>
      ) : (
        <>
          <p className="text-gray-500 text-sm mb-4">
            Showing {filtered.length} product{filtered.length !== 1 ? "s" : ""}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </>
      )}

      {/* Features Section */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
          <p className="text-4xl mb-3">🌿</p>
          <h3 className="font-bold text-gray-800">100% Natural</h3>
          <p className="text-gray-500 text-sm mt-1">
            Free-range farm raised without hormones
          </p>
        </div>
        <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
          <p className="text-4xl mb-3">🚚</p>
          <h3 className="font-bold text-gray-800">Fresh Delivery</h3>
          <p className="text-gray-500 text-sm mt-1">
            Morning & evening delivery slots available
          </p>
        </div>
        <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
          <p className="text-4xl mb-3">⚖️</p>
          <h3 className="font-bold text-gray-800">Weight Based</h3>
          <p className="text-gray-500 text-sm mt-1">
            Order by kg — minimum 0.5kg per order
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
