import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchCart, addToCart, removeFromCart, fetchWishlist } from "../redux/cartSlice.js";
import { Button, Loader } from "../components/UIComponents.jsx";
import { FiTrash2, FiShoppingBag, FiArrowRight, FiPercent } from "react-icons/fi";
import axios from "axios";
import toast from "react-hot-toast";

export const CartPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cart, loading } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponAppliedCode, setCouponAppliedCode] = useState("");

  useEffect(() => {
    if (user) {
      dispatch(fetchCart());
    }
  }, [dispatch, user]);

  const handleQuantityChange = (productId, currentQty, increment) => {
    const newQty = increment ? currentQty + 1 : Math.max(1, currentQty - 1);
    dispatch(addToCart({ productId, quantity: newQty }));
    toast.success("Quantity updated");
  };

  const handleRemove = (productId) => {
    dispatch(removeFromCart(productId));
    toast.success("Item removed from cart");
  };

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponCode) return;
    try {
      const response = await axios.post("/api/orders/coupons/validate", { code: couponCode });
      setCouponDiscount(response.data.discountPercent);
      setCouponAppliedCode(response.data.code);
      toast.success(`Coupon code ${response.data.code} applied! (${response.data.discountPercent}% Off)`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Invalid Coupon Code");
    }
  };

  // Computations
  const itemsPrice = cart?.items?.reduce((sum, item) => {
    const finalPrice = item.product.price - (item.product.price * (item.product.discount / 100));
    return sum + (finalPrice * item.quantity);
  }, 0) || 0;

  const discountVal = (itemsPrice * (couponDiscount / 100));
  const taxPrice = Math.round(itemsPrice * 0.18); // 18% tax GST
  const shippingPrice = itemsPrice > 499 ? 0 : 49;
  const grandTotal = Math.round((itemsPrice - discountVal) + taxPrice + shippingPrice);

  const handleCheckout = () => {
    navigate("/checkout", {
      state: {
        itemsPrice,
        taxPrice,
        shippingPrice,
        discountPrice: discountVal,
        totalPrice: grandTotal,
        couponCode: couponAppliedCode
      }
    });
  };

  if (!user) {
    return (
      <div className="text-center py-16 bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-100 p-6">
        <h2 className="text-lg font-bold dark:text-white">Access Denied</h2>
        <p className="text-xs text-neutral-500 mt-2 mb-6">Please log in to view and manage your shopping cart.</p>
        <Link to="/login" className="bg-gold-rose text-white text-xs font-semibold px-6 py-2.5 rounded-full">Sign In</Link>
      </div>
    );
  }

  if (loading) return <Loader />;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
      {/* Items list */}
      <div className="lg:col-span-2 space-y-6">
        <h2 className="text-xl font-bold dark:text-white flex items-center gap-2">
          <FiShoppingBag /> Shopping Bag ({cart?.items?.length || 0})
        </h2>

        {cart?.items?.length > 0 ? (
          <div className="space-y-4">
            {cart.items.map((item) => {
              if (!item.product) return null;
              const unitPrice = item.product.price - (item.product.price * (item.product.discount / 100));
              return (
                <div key={item._id} className="bg-[#FFEBF0] dark:bg-[#FFEBF0] p-4 rounded-2xl border border-neutral-100 dark:border-neutral-200 flex gap-4 items-center justify-between">
                  <div className="flex gap-4 items-center flex-1">
                    <img 
                      src={item.product.images[0]} 
                      alt={item.product.name} 
                      className="w-16 h-16 rounded-xl object-cover"
                    />
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-neutral-800 dark:text-neutral-800">{item.product.name}</h4>
                      <p className="text-[10px] text-neutral-400 font-semibold uppercase">{item.product.brand}</p>
                      <span className="text-xs font-extrabold text-[#E91E63] block">₹{Math.round(unitPrice)}</span>
                    </div>
                  </div>

                  {/* Quantity Actions */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-neutral-200 dark:border-neutral-700 rounded-full px-3 py-1 bg-white dark:bg-neutral-800">
                      <button onClick={() => handleQuantityChange(item.product._id, item.quantity, false)} className="px-1.5 font-semibold text-xs text-neutral-500">-</button>
                      <span className="px-3 text-xs font-bold dark:text-white">{item.quantity}</span>
                      <button onClick={() => handleQuantityChange(item.product._id, item.quantity, true)} className="px-1.5 font-semibold text-xs text-neutral-500">+</button>
                    </div>

                    <button onClick={() => handleRemove(item.product._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-all">
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800">
            <span className="text-4xl block mb-2">🛍️</span>
            <h3 className="text-xs font-semibold dark:text-white">Your Shopping Bag is empty</h3>
            <p className="text-xs text-neutral-400 mt-1">Discover premium skincare & makeup in our catalog!</p>
            <Link to="/shop" className="inline-block mt-4 bg-gold-rose text-white text-xs font-semibold px-6 py-2.5 rounded-full">Start Shopping</Link>
          </div>
        )}
      </div>

      {/* Summary Invoice / Promo code form */}
      {cart?.items?.length > 0 && (
        <div className="space-y-6">
          {/* Promo code */}
          <div className="bg-[#FFF8FA] dark:bg-[#3D1A24] p-6 rounded-2xl border border-[#E91E63]/25 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider dark:text-white">Apply Coupon</h3>
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                placeholder="PROMOCODE"
                className="flex-1 bg-[#FFF8FA] dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs px-3 py-2 rounded-xl outline-none focus:border-[#E91E63] uppercase dark:text-white"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
              />
              <button type="submit" className="bg-[#E91E63] hover:bg-[#C2185B] text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all flex items-center gap-1">
                <FiPercent /> Apply
              </button>
            </form>
          </div>

          {/* Grand total values */}
          <div className="bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-100 dark:border-neutral-800 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider dark:text-white border-b border-neutral-100 dark:border-neutral-800 pb-2">Order Summary</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-neutral-500">
                <span>Subtotal</span>
                <span>₹{itemsPrice}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-green-600 font-medium">
                  <span>Discount ({couponDiscount}%)</span>
                  <span>-₹{Math.round(discountVal)}</span>
                </div>
              )}
              <div className="flex justify-between text-neutral-500">
                <span>Tax (GST 18%)</span>
                <span>₹{taxPrice}</span>
              </div>
              <div className="flex justify-between text-neutral-500">
                <span>Shipping Charges</span>
                <span>{shippingPrice === 0 ? "FREE" : `₹${shippingPrice}`}</span>
              </div>
              <div className="flex justify-between text-neutral-800 dark:text-white font-extrabold text-sm border-t border-neutral-100 dark:border-neutral-800 pt-3">
                <span>Grand Total</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>

            <Button onClick={handleCheckout} className="w-full py-3.5 flex items-center justify-center gap-2">
              Proceed to Checkout <FiArrowRight />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

// Wishlist Page Component
export const WishlistPage = () => {
  const dispatch = useDispatch();
  const { wishlist, loading } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (user) {
      dispatch(fetchWishlist());
    }
  }, [dispatch, user]);

  const handleAddToCart = (productId) => {
    dispatch(addToCart({ productId, quantity: 1 }));
    toast.success("Added to cart!");
  };

  if (!user) {
    return (
      <div className="text-center py-16 bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-100 p-6">
        <h2 className="text-lg font-bold dark:text-white">Access Denied</h2>
        <p className="text-xs text-neutral-500 mt-2 mb-6">Please log in to view and manage your wishlist details.</p>
        <Link to="/login" className="bg-gold-rose text-white text-xs font-semibold px-6 py-2.5 rounded-full">Sign In</Link>
      </div>
    );
  }

  if (loading) return <Loader />;

  const products = wishlist?.products || [];

  return (
    <div className="space-y-6 pb-12">
      <h2 className="text-xl font-bold dark:text-white">My Wishlist ({products.length})</h2>
      {products.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((prod) => (
            <div key={prod._id} className="relative bg-[#FFEBF0] dark:bg-[#FFEBF0] rounded-2xl overflow-hidden border border-primary/10 p-4">
              <Link to={`/product/${prod._id}`} className="block aspect-square overflow-hidden rounded-xl bg-neutral-50">
                <img src={prod.images[0]} alt={prod.name} className="w-full h-full object-cover hover:scale-105 transition-transform" />
              </Link>
              <div className="mt-3 space-y-1">
                <p className="text-[10px] font-bold text-neutral-400 uppercase">{prod.brand}</p>
                <Link to={`/product/${prod._id}`} className="text-xs font-bold text-neutral-800 dark:text-neutral-800 hover:text-[#E91E63] line-clamp-1 block">{prod.name}</Link>
                <span className="text-xs font-extrabold text-[#E91E63] block">₹{prod.price}</span>
                <button
                  onClick={() => handleAddToCart(prod._id)}
                  className="mt-3 w-full bg-[#E91E63] hover:bg-[#C2185B] text-white text-[11px] font-bold py-2 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1 active:scale-95 cursor-pointer"
                >
                  <FiShoppingBag className="w-3 h-3" /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800">
          <span className="text-4xl block mb-2">💖</span>
          <h3 className="text-xs font-semibold dark:text-white">Wishlist is empty</h3>
          <p className="text-xs text-neutral-400 mt-1 font-medium">Add favorite items to purchase later!</p>
        </div>
      )}
    </div>
  );
};
