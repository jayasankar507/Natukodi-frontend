import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();

  const handleAddToCart = async () => {
    if (!user) {
      toast.error("Please login to add items to cart");
      return;
    }
    await addToCart(product._id, 1);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
     
      {/* Product Image */}
      {/* Product Image */}
      <Link to={`/product/${product._id}`}>
        <div className="w-full h-52 bg-white overflow-hidden">
          <img
            src={product.image || "https://placehold.co/400x300?text=NatuKodi"}
            alt={product.name}
            className="w-full h-full object-contain hover:scale-105 transition duration-300"
          />
        </div>
      </Link>

      {/* Product Info */}
      <div className="p-4">
        {/* Category Badge */}
        <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full font-medium">
          {product.category}
        </span>

        {/* Name */}
        <Link to={`/product/${product._id}`}>
          <h3 className="text-lg font-bold text-gray-800 mt-2 hover:text-orange-500 transition">
            {product.name}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-gray-500 text-sm mt-1 line-clamp-2">
          {product.description || "Fresh farm-raised country chicken"}
        </p>

        {/* Price */}
        <div className="mt-3 flex items-center justify-between">
          <div>
            <span className="text-xl font-bold text-orange-500">
              ₹{product.pricePerKg}
            </span>
            <span className="text-gray-400 text-sm"></span>
          </div>

          {/* Stock */}
          {product.stock > 0 ? (
            <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full">
              In Stock
            </span>
          ) : (
            <span className="text-xs text-red-500 font-medium bg-red-50 px-2 py-1 rounded-full">
              Out of Stock
            </span>
          )}
        </div>

        {/* Min Weight */}
        <p className="text-xs text-gray-400 mt-1">
          Min order: {product.minWeight || 1}
        </p>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className="mt-4 w-full bg-orange-500 text-white py-2 rounded-xl font-semibold hover:bg-orange-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {product.stock === 0 ? "Out of Stock" : "🛒 Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
