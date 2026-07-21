import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchProducts } from "../redux/productSlice.js";
import { addToCart, toggleWishlist } from "../redux/cartSlice.js";
import { Loader, StarRating } from "../components/UIComponents.jsx";
import { FiHeart, FiShoppingBag } from "react-icons/fi";
import toast from "react-hot-toast";

export const ProductsPage = () => {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);
  const { wishlist } = useSelector((state) => state.cart);

  useEffect(() => {
    dispatch(fetchProducts({ limit: 100 }));
  }, [dispatch]);

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    dispatch(addToCart({ productId: product._id, quantity: 1 }));
    toast.success(`${product.name} added to cart!`);
  };

  const handleToggleWishlist = (e, productId) => {
    e.preventDefault();
    dispatch(toggleWishlist(productId));
    const isInWishlist = wishlist?.products?.some((p) => p._id === productId);
    toast.success(isInWishlist ? "Removed from Wishlist" : "Added to Wishlist");
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-8 pb-12">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-black uppercase tracking-wider text-neutral-800 dark:text-white">Our Premium Collection</h1>
        <p className="text-xs text-neutral-400 font-semibold tracking-widest uppercase">Luxury Cosmetics & Beauty Essentials</p>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((prod) => {
            const finalPrice = prod.price - (prod.price * (prod.discount / 100));
            const isInWishlist = wishlist?.products?.some((p) => p._id === prod._id);

            return (
              <div key={prod._id} className="group relative bg-[#FFEBF0] dark:bg-[#FFEBF0] rounded-3xl overflow-hidden border border-primary/10 hover-gold-glow transition-all duration-300 flex flex-col justify-between shadow-sm p-4 text-neutral-800">
                {/* Image Link */}
                <Link to={`/product/${prod._id}`} className="block overflow-hidden relative pt-[100%] rounded-2xl bg-white">
                  <img
                    src={prod.images[0] || "/uploads/placeholder.png"}
                    alt={prod.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                  {prod.discount > 0 && (
                    <span className="absolute top-3 left-3 bg-[#E91E63] text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                      {prod.discount}% OFF
                    </span>
                  )}
                </Link>

                {/* Details */}
                <div className="mt-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <p className="text-[9px] font-bold uppercase tracking-wider text-neutral-400">{prod.brand}</p>
                    <Link to={`/product/${prod._id}`} className="block text-xs font-bold text-neutral-800 hover:text-[#E91E63] line-clamp-1 transition-colors">
                      {prod.name}
                    </Link>
                    <StarRating rating={prod.rating} count={prod.reviewsCount} />
                  </div>

                  <div className="mt-3 pt-3 border-t border-primary/5">
                    <div className="flex items-baseline gap-1.5 mb-3">
                      <span className="text-sm font-extrabold text-[#E91E63]">₹{Math.round(finalPrice)}</span>
                      {prod.discount > 0 && (
                        <span className="text-xs text-neutral-400 line-through">₹{prod.price}</span>
                      )}
                    </div>

                    {/* Prominent Action Buttons Side-by-Side at the bottom */}
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => handleAddToCart(e, prod)}
                        disabled={prod.stock === 0}
                        className="flex-1 bg-[#E91E63] hover:bg-[#C2185B] disabled:opacity-50 text-white text-[11px] font-bold py-2 px-3 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1 active:scale-95 cursor-pointer"
                      >
                        <FiShoppingBag className="w-3.5 h-3.5" /> Cart
                      </button>
                      <button
                        onClick={(e) => handleToggleWishlist(e, prod._id)}
                        className={`p-2 rounded-xl border transition-all active:scale-95 cursor-pointer flex items-center justify-center ${
                          isInWishlist
                            ? "bg-[#E91E63] text-white border-transparent"
                            : "bg-white hover:bg-neutral-50 text-[#E91E63] border-neutral-200"
                        }`}
                      >
                        <FiHeart className={`w-3.5 h-3.5 ${isInWishlist ? "fill-white" : ""}`} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-3xl border border-neutral-100">
          <span className="text-4xl block mb-2">🌸</span>
          <h3 className="text-sm font-semibold">No products found</h3>
          <p className="text-xs text-neutral-400 mt-1">Check back later for fresh new products!</p>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
