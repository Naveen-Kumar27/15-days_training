import React from "react";
import { Link } from "react-router-dom";
import { FiHeart, FiShoppingBag, FiStar } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, toggleWishlist } from "../redux/cartSlice.js";
import toast from "react-hot-toast";

// Premium Button Component
export const Button = ({ children, onClick, type = "button", variant = "primary", className = "", disabled = false }) => {
  const styles = {
    primary: "bg-gold-rose hover:bg-primary-hover text-white font-semibold transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50 active:scale-95",
    secondary: "bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800 font-semibold transition-all duration-300 active:scale-95",
    danger: "bg-red-500 hover:bg-red-600 text-white font-semibold transition-all duration-300 active:scale-95"
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-5 py-2.5 rounded-full text-xs md:text-sm tracking-wide focus:outline-none focus:ring-2 focus:ring-primary/25 ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

// Input Component
export const Input = React.forwardRef(({ label, type = "text", placeholder, error, className = "", ...props }, ref) => {
  return (
    <div className="space-y-1.5 w-full">
      {label && <label className="text-xs font-semibold text-neutral-600 tracking-wide block">{label}</label>}
      <input
        type={type}
        ref={ref}
        placeholder={placeholder}
        className={`w-full bg-white border ${error ? "border-red-500" : "border-neutral-200"} focus:border-primary text-sm px-4 py-2.5 rounded-xl outline-none transition-all duration-300 focus:ring-2 focus:ring-primary/10 text-neutral-800 placeholder:text-black placeholder:opacity-85 ${className}`}
        {...props}
      />
      {error && <p className="text-red-500 text-[10px] font-medium tracking-wide mt-0.5">{error}</p>}
    </div>
  );
});

// Modal Component
export const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div className="absolute inset-0 bg-neutral-950/65 backdrop-blur-sm" onClick={onClose}></div>
      {/* Box */}
      <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 max-w-md w-full relative z-10 border border-primary/10 animate-fade-in shadow-2xl">
        <h3 className="text-base font-bold text-neutral-800 dark:text-neutral-100 mb-4">{title}</h3>
        <div>{children}</div>
      </div>
    </div>
  );
};

// Loader Component
export const Loader = ({ className = "" }) => {
  return (
    <div className={`flex items-center justify-center py-10 ${className}`}>
      <div className="w-8 h-8 border-4 border-[#F8BBD0] border-t-primary rounded-full animate-spin"></div>
    </div>
  );
};

// StarRating Component
export const StarRating = ({ rating, count }) => {
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center text-yellow-400">
        {[...Array(5)].map((_, i) => (
          <FiStar key={i} className={`w-3.5 h-3.5 ${i < Math.round(rating) ? "fill-yellow-400" : "text-neutral-300"}`} />
        ))}
      </div>
      {count !== undefined && <span className="text-[10px] text-neutral-400 font-medium">({count})</span>}
    </div>
  );
};

// ProductCard Component
export const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const { wishlist } = useSelector((state) => state.cart);
  const isInWishlist = wishlist?.products?.some((p) => p._id === product._id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch(addToCart({ productId: product._id, quantity: 1 }));
    toast.success(`${product.name} added to cart!`);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    dispatch(toggleWishlist(product._id));
    toast.success(isInWishlist ? "Removed from Wishlist" : "Added to Wishlist");
  };

  const finalPrice = product.price - (product.price * (product.discount / 100));

  return (
    <div className="group relative bg-white dark:bg-neutral-900 rounded-2xl overflow-hidden border border-primary/5 hover:border-primary/25 hover-gold-glow transition-all duration-300 flex flex-col justify-between shadow-sm">
      {/* Badges & Wishlist Action */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {product.discount > 0 && (
          <span className="bg-primary text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm animate-pulse-glow">
            {product.discount}% OFF
          </span>
        )}
        {product.stock === 0 && (
          <span className="bg-neutral-800 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
            Sold Out
          </span>
        )}
      </div>

      <button
        onClick={handleToggleWishlist}
        className={`absolute top-3 right-3 z-10 p-2.5 rounded-full shadow-md transition-all duration-300 hover:scale-110 active:scale-95 ${
          isInWishlist ? "bg-primary text-white" : "bg-white dark:bg-neutral-800 text-primary-hover hover:bg-[#FFF8FA] dark:hover:bg-neutral-700"
        }`}
      >
        <FiHeart className={`w-4 h-4 ${isInWishlist ? "fill-white" : ""}`} />
      </button>

      {/* Image link */}
      <Link to={`/product/${product._id}`} className="block overflow-hidden relative pt-[100%] bg-neutral-50 dark:bg-neutral-800">
        <img
          src={product.images[0] || "/uploads/placeholder.png"}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        {/* Soft elegant overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </Link>

      {/* Info details */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="space-y-1">
          <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">{product.brand}</p>
          <Link to={`/product/${product._id}`} className="block text-sm font-semibold text-neutral-800 dark:text-neutral-100 hover:text-primary line-clamp-1 transition-colors">
            {product.name}
          </Link>
          <StarRating rating={product.rating} count={product.reviewsCount} />
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-neutral-100 dark:border-neutral-800">
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm font-extrabold text-primary">₹{Math.round(finalPrice)}</span>
            {product.discount > 0 && (
              <span className="text-xs text-neutral-400 line-through">₹{product.price}</span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="bg-gold-rose hover:bg-primary-hover text-white p-2.5 rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg active:scale-95"
          >
            <FiShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
