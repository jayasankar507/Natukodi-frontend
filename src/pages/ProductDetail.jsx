import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";
import toast from "react-hot-toast";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(0.5);
  const [review, setReview] = useState({ rating: 5, comment: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await API.get(`/products/${id}`);
        setProduct(data);
        setQuantity(data.minWeight);
      } catch (error) {
        toast.error("Product not found");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      toast.error("Please login to add items to cart");
      navigate("/login");
      return;
    }
    await addToCart(product._id, quantity);
    toast.success(`${product.name} (${quantity}kg) added to cart!`);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please login to add a review");
      return;
    }
    setSubmitting(true);
    try {
      await API.post(`/products/${id}/review`, review);
      toast.success("Review added successfully!");
      // Refresh product
      const { data } = await API.get(`/products/${id}`);
      setProduct(data);
      setReview({ rating: 5, comment: "" });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add review");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;
  if (!product) return null;

  const totalPrice = (product.pricePerKg * quantity).toFixed(2);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="mb-6 text-orange-500 hover:underline flex items-center gap-1"
      >
        ← Back to Home
      </button>

      {/* Product Section */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="w-full h-72 md:h-full bg-white overflow-hidden">
          <img
            src={product.image || "https://placehold.co/600x400?text=NatuKodi"}
            alt={product.name}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Details */}
        <div className="p-6 flex flex-col justify-between">
          <div>
            {/* Category */}
            <span className="text-xs bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-medium">
              {product.category}
            </span>

            {/* Name */}
            <h1 className="text-2xl font-bold text-gray-800 mt-3">
              {product.name}
            </h1>

            {/* Description */}
            <p className="text-gray-500 mt-2">{product.description}</p>

            {/* Price */}
            <div className="mt-4">
              <span className="text-3xl font-bold text-orange-500">
                ₹{product.pricePerKg}
              </span>
              <span className="text-gray-400"></span>
            </div>

            {/* Stock */}
            <p className="text-sm mt-1">
              {product.stock > 0 ? (
                <span className="text-green-600 font-medium">
                  ✅ In Stock ({product.stock}kg available)
                </span>
              ) : (
                <span className="text-red-500 font-medium">
                  ❌ Out of Stock
                </span>
              )}
            </p>
          </div>

          {/* Quantity Selector */}
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Quantity (kg)
            </label>
            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  setQuantity((q) =>
                    Math.max(product.minWeight, +(q - 0.5).toFixed(1)),
                  )
                }
                className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 font-bold text-xl hover:bg-orange-200 transition"
              >
                −
              </button>
              <span className="text-xl font-bold text-gray-800 w-16 text-center">
                {quantity}kg
              </span>
              <button
                onClick={() =>
                  setQuantity((q) =>
                    Math.min(product.stock, +(q + 0.5).toFixed(1)),
                  )
                }
                className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 font-bold text-xl hover:bg-orange-200 transition"
              >
                +
              </button>
            </div>
            <p className="text-sm text-gray-400 mt-1">
              Min: {product.minWeight}kg
            </p>

            {/* Total Price */}
            <div className="mt-4 bg-orange-50 rounded-xl p-3">
              <p className="text-gray-600 text-sm">Total Price</p>
              <p className="text-2xl font-bold text-orange-500">
                ₹{totalPrice}
              </p>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="mt-4 w-full bg-orange-500 text-white py-3 rounded-xl font-semibold hover:bg-orange-600 transition disabled:opacity-50 disabled:cursor-not-allowed text-lg"
            >
              {product.stock === 0 ? "Out of Stock" : "🛒 Add to Cart"}
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-8 bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Customer Reviews ({product.ratings?.length || 0})
        </h2>

        {/* Existing Reviews */}
        {product.ratings?.length === 0 ? (
          <p className="text-gray-400 text-sm">
            No reviews yet. Be the first to review!
          </p>
        ) : (
          <div className="space-y-4 mb-6">
            {product.ratings.map((r, i) => (
              <div key={i} className="border-b border-gray-100 pb-4">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400">
                    {"★".repeat(r.rating)}
                    {"☆".repeat(5 - r.rating)}
                  </span>
                  <span className="text-sm text-gray-500">
                    {new Date(r.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-gray-700 mt-1">{r.comment}</p>
              </div>
            ))}
          </div>
        )}

        {/* Add Review Form */}
        {user && (
          <form onSubmit={handleReviewSubmit} className="mt-4 border-t pt-4">
            <h3 className="font-semibold text-gray-700 mb-3">
              Add Your Review
            </h3>

            {/* Star Rating */}
            <div className="mb-3">
              <label className="block text-sm text-gray-600 mb-1">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReview({ ...review, rating: star })}
                    className={`text-2xl transition ${
                      star <= review.rating
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            {/* Comment */}
            <textarea
              value={review.comment}
              onChange={(e) =>
                setReview({ ...review, comment: e.target.value })
              }
              placeholder="Share your experience..."
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />

            <button
              type="submit"
              disabled={submitting}
              className="mt-3 bg-orange-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-orange-600 transition disabled:opacity-60"
            >
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
