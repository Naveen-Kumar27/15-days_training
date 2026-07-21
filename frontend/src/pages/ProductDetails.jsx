import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductDetails, fetchProducts } from "../redux/productSlice.js";
import { addToCart, toggleWishlist } from "../redux/cartSlice.js";
import { StarRating, Loader, Button, ProductCard } from "../components/UIComponents.jsx";
import axios from "axios";
import toast from "react-hot-toast";
import { FiHeart, FiShoppingBag, FiTruck, FiShield, FiTag } from "react-icons/fi";

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { product, loading, products: allProducts } = useSelector((state) => state.products);
  const { wishlist } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  const [activeTab, setActiveTab] = useState("description");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState("");
  
  // Review Formulation States
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const isInWishlist = wishlist?.products?.some((p) => p._id === id);

  useEffect(() => {
    dispatch(fetchProductDetails(id));
    // Fetch external reviews
    axios.get(`/api/orders/reviews/product/${id}`)
      .then(res => setReviews(res.data))
      .catch(err => console.log(err));
  }, [dispatch, id]);

  useEffect(() => {
    if (product) {
      setSelectedImage(product.images[0]);
      // Fetch products to display at the bottom
      dispatch(fetchProducts({ limit: 8 }));
    }
  }, [product, dispatch]);

  const handleAddToCart = () => {
    dispatch(addToCart({ productId: id, quantity }));
    toast.success(`${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    dispatch(addToCart({ productId: id, quantity }));
    navigate("/cart");
  };

  const handleToggleWishlist = () => {
    dispatch(toggleWishlist(id));
    toast.success(isInWishlist ? "Removed from Wishlist" : "Added to Wishlist");
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please log in to submit a review");
      return;
    }
    try {
      const response = await axios.post(`/api/orders/reviews/product/${id}`, { rating, comment });
      setReviews([response.data, ...reviews]);
      toast.success("Review submitted successfully!");
      setComment("");
      // Refetch details to update average rating metric
      dispatch(fetchProductDetails(id));
    } catch (error) {
      toast.error(error.response?.data?.message || "Already reviewed or invalid request");
    }
  };

  if (loading || !product) return <Loader />;

  const finalPrice = product.price - (product.price * (product.discount / 100));
  const relatedProducts = allProducts.filter(p => p._id !== id).slice(0, 8);

  return (
    <div className="space-y-12 pb-12">
      {/* Upper Grid Layout */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Side: Images Viewer */}
        <div className="space-y-4">
          <div className="aspect-square bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden border border-[#E91E63]/10 relative">
            <img 
              src={selectedImage || "/uploads/placeholder.png"} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex gap-2">
            {product.images.map((img, index) => (
              <button 
                key={index} 
                onClick={() => setSelectedImage(img)}
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 ${selectedImage === img ? "border-[#E91E63]" : "border-transparent"}`}
              >
                <img src={img} alt="preview" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: details and checkout specs */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#E91E63] uppercase tracking-wider bg-[#FFF8FA] dark:bg-neutral-800 border border-[#E91E63]/15 px-3 py-1 rounded-full">{product.brand}</span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-neutral-900 dark:text-neutral-100">{product.name}</h1>
            <div className="flex items-center gap-4">
              <StarRating rating={product.rating} count={product.reviewsCount} />
              <span className="text-xs font-semibold text-neutral-400">SKU: {product.sku}</span>
            </div>
          </div>

          <div className="flex items-baseline gap-3 border-y border-neutral-100 dark:border-neutral-850 py-4">
            <span className="text-2xl font-black text-[#E91E63]">₹{Math.round(finalPrice)}</span>
            {product.discount > 0 && (
              <>
                <span className="text-sm text-neutral-400 line-through">₹{product.price}</span>
                <span className="text-xs text-red-500 font-bold uppercase">{product.discount}% OFF</span>
              </>
            )}
          </div>

          <p className="text-xs text-neutral-500 leading-relaxed">{product.description}</p>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-300">
              <FiTruck className="text-[#E91E63] w-4 h-4" />
              <span>Standard delivery in 2-4 days</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-300">
              <FiShield className="text-[#E91E63] w-4 h-4" />
              <span>100% Genuine product guaranteed</span>
            </div>
          </div>

          {/* Action configurations */}
          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-neutral-200 dark:border-neutral-700 rounded-full px-4 py-2 bg-white dark:bg-neutral-900">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-2 font-bold dark:text-white"
                >-</button>
                <span className="px-4 text-sm font-semibold dark:text-white">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-2 font-bold dark:text-white"
                >+</button>
              </div>

              <button 
                onClick={handleToggleWishlist}
                className={`p-3.5 rounded-full border shadow-sm ${isInWishlist ? "bg-[#E91E63] text-white border-transparent" : "bg-white text-[#C2185B] border-neutral-200 hover:bg-[#FFF8FA]"}`}
              >
                <FiHeart className="w-5 h-5" />
              </button>
            </div>

            <div className="flex gap-4">
              <Button onClick={handleAddToCart} variant="primary" className="flex-1 py-3.5 flex items-center justify-center gap-2">
                <FiShoppingBag /> Add to Cart
              </Button>
              <Button onClick={handleBuyNow} variant="secondary" className="flex-1 py-3.5 border-[#E91E63]/25 hover:border-[#E91E63] text-[#E91E63]">
                Buy Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs description ingredients details */}
      <section className="bg-white dark:bg-neutral-900 rounded-3xl p-6 md:p-8 border border-neutral-100 dark:border-neutral-800 space-y-6">
        <div className="flex border-b border-neutral-100 dark:border-neutral-800 pb-3 gap-6">
          {["description", "ingredients", "usage", "skinType"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-xs font-bold uppercase tracking-wider pb-1.5 transition-all ${
                activeTab === tab ? "text-[#E91E63] border-b-2 border-[#E91E63]" : "text-neutral-400"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="text-xs text-neutral-600 dark:text-neutral-355 leading-relaxed">
          {activeTab === "description" && <p>{product.description}</p>}
          {activeTab === "ingredients" && <p>{product.ingredients || "No specific active ingredients listed."}</p>}
          {activeTab === "usage" && <p>{product.usageInstructions || "Apply a small amount and blend smoothly into targeted areas."}</p>}
          {activeTab === "skinType" && <p>Optimized skin type: <strong>{product.skinType}</strong></p>}
        </div>
      </section>

      {/* Reviews Feedback formulation */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: submit review form */}
        <div className="bg-white dark:bg-neutral-900 p-6 rounded-3xl border border-neutral-105 dark:border-neutral-800 space-y-4 h-fit">
          <h3 className="text-sm font-bold dark:text-white uppercase tracking-wider">Leave a Review</h3>
          <form onSubmit={handleReviewSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold text-neutral-500 uppercase">Rating</label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full bg-[#FFF8FA] dark:bg-neutral-800 border border-neutral-200 text-xs px-3 py-2.5 rounded-xl outline-none"
              >
                <option value="5">5 Stars - Excellent</option>
                <option value="4">4 Stars - Very Good</option>
                <option value="3">3 Stars - Good</option>
                <option value="2">2 Stars - Fair</option>
                <option value="1">1 Star - Poor</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold text-neutral-500 uppercase">Comment</label>
              <textarea
                placeholder="Share your beauty experience..."
                rows="4"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full bg-[#FFF8FA] dark:bg-neutral-800 border border-neutral-200 text-xs px-3 py-2.5 rounded-xl outline-none focus:border-[#E91E63] dark:text-white"
                required
              ></textarea>
            </div>

            <Button type="submit" variant="primary" className="w-full">
              Submit Review
            </Button>
          </form>
        </div>

        {/* Right: user review history list */}
        <div className="lg:col-span-2 bg-white dark:bg-neutral-900 p-6 rounded-3xl border border-neutral-105 dark:border-neutral-800 space-y-6">
          <h3 className="text-sm font-bold dark:text-white uppercase tracking-wider">Customer Reviews</h3>
          
          <div className="space-y-4 overflow-y-auto max-h-96 pr-2 no-scrollbar">
            {reviews.length > 0 ? (
              reviews.map((rev) => (
                <div key={rev._id} className="border-b border-neutral-100 dark:border-neutral-800 pb-4 space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold dark:text-white">{rev.userName}</span>
                    <StarRating rating={rev.rating} />
                  </div>
                  <p className="text-xs text-neutral-500 leading-relaxed">{rev.comment}</p>
                  <span className="text-[10px] text-neutral-400 font-medium block">
                    {new Date(rev.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-xs text-neutral-400">Be the first to review this luxury product.</p>
            )}
          </div>
        </div>
      </section>

      {/* 5. Related Cosmetics Catalog list */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-xl font-bold dark:text-white text-center md:text-left">More Products to Explore</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((prod) => (
              <ProductCard key={prod._id} product={prod} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;
