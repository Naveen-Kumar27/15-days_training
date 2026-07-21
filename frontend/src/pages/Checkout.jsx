import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchCart, clearCart } from "../redux/cartSlice.js";
import { Button, Input, Loader } from "../components/UIComponents.jsx";
import axios from "axios";
import toast from "react-hot-toast";
import { FiCheckCircle, FiChevronRight, FiMapPin, FiCreditCard } from "react-icons/fi";

export const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const { cart } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  
  // Custom new address forms
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [fullName, setFullName] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [phone, setPhone] = useState("");

  const pricing = location.state || {
    itemsPrice: 0,
    taxPrice: 0,
    shippingPrice: 0,
    discountPrice: 0,
    totalPrice: 0
  };

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    // Fetch addresses
    axios.get("/api/users/addresses")
      .then(res => {
        setAddresses(res.data);
        if (res.data.length > 0) {
          const def = res.data.find(addr => addr.isDefault) || res.data[0];
          setSelectedAddress(def);
        }
      })
      .catch(err => console.log(err));
  }, [user, navigate]);

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("/api/users/addresses", {
        fullName,
        addressLine1,
        city,
        state,
        postalCode,
        phone,
        isDefault: addresses.length === 0
      });
      setAddresses(response.data);
      setSelectedAddress(response.data[response.data.length - 1]);
      setShowAddressForm(false);
      toast.success("Address added successfully!");
      // Reset
      setFullName("");
      setAddressLine1("");
      setCity("");
      setState("");
      setPostalCode("");
      setPhone("");
    } catch (error) {
      toast.error("Failed to add address");
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      toast.error("Please select a shipping address");
      return;
    }

    const orderItems = cart.items.map(item => ({
      product: item.product._id,
      name: item.product.name,
      quantity: item.quantity,
      price: item.product.price - (item.product.price * (item.product.discount / 100)),
      images: item.product.images
    }));

    const orderData = {
      orderItems,
      shippingAddress: {
        fullName: selectedAddress.fullName,
        addressLine1: selectedAddress.addressLine1,
        city: selectedAddress.city,
        state: selectedAddress.state,
        postalCode: selectedAddress.postalCode,
        country: selectedAddress.country || "India",
        phone: selectedAddress.phone
      },
      paymentMethod,
      itemsPrice: pricing.itemsPrice,
      taxPrice: pricing.taxPrice,
      shippingPrice: pricing.shippingPrice,
      discountPrice: pricing.discountPrice,
      totalPrice: pricing.totalPrice
    };

    try {
      const response = await axios.post("/api/orders", orderData);
      dispatch(clearCart());
      toast.success("Order placed successfully!");
      navigate("/order-success", { state: { orderId: response.data._id } });
    } catch (error) {
      toast.error(error.response?.data?.message || "Checkout failed");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
      {/* Forms details */}
      <div className="lg:col-span-2 space-y-6">
        {/* Address Selection */}
        <div className="bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-100 dark:border-neutral-800 space-y-4">
          <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider dark:text-white flex items-center gap-1.5">
              <FiMapPin /> 1. Shipping Address
            </h3>
            {!showAddressForm && (
              <button onClick={() => setShowAddressForm(true)} className="text-xs font-bold text-[#E91E63] hover:underline">
                + Add Address
              </button>
            )}
          </div>

          {/* Add Address Form */}
          {showAddressForm && (
            <form onSubmit={handleAddAddress} className="space-y-4 border border-[#E91E63]/15 p-4 rounded-xl">
              <div className="grid grid-cols-2 gap-4">
                <Input label="Full Name" placeholder="Jane Doe" value={fullName} onChange={e => setFullName(e.target.value)} required />
                <Input label="Phone Number" placeholder="9876543210" value={phone} onChange={e => setPhone(e.target.value)} required />
              </div>
              <Input label="Street Address" placeholder="Flat, Street, Area" value={addressLine1} onChange={e => setAddressLine1(e.target.value)} required />
              <div className="grid grid-cols-3 gap-4">
                <Input label="City" placeholder="Mumbai" value={city} onChange={e => setCity(e.target.value)} required />
                <Input label="State" placeholder="Maharashtra" value={state} onChange={e => setState(e.target.value)} required />
                <Input label="Postal Code" placeholder="400001" value={postalCode} onChange={e => setPostalCode(e.target.value)} required />
              </div>
              <div className="flex gap-2 justify-end pt-2">
                <Button onClick={() => setShowAddressForm(false)} variant="secondary">Cancel</Button>
                <Button type="submit" variant="primary">Save Address</Button>
              </div>
            </form>
          )}

          {/* Select Saved Address */}
          {addresses.length > 0 ? (
            <div className="space-y-3">
              {addresses.map((addr) => (
                <div 
                  key={addr._id} 
                  onClick={() => setSelectedAddress(addr)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    selectedAddress?._id === addr._id ? "border-[#E91E63] bg-[#FFF8FA]" : "border-neutral-200 hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-850"
                  }`}
                >
                  <p className="text-xs font-bold dark:text-white">{addr.fullName} <span className="text-[10px] text-neutral-400 font-medium ml-2">({addr.phone})</span></p>
                  <p className="text-xs text-neutral-500 mt-1">{addr.addressLine1}, {addr.city}, {addr.state} - {addr.postalCode}</p>
                </div>
              ))}
            </div>
          ) : (
            !showAddressForm && <p className="text-xs text-neutral-400">No saved addresses. Please add a shipping address details.</p>
          )}
        </div>

        {/* Payment Methods */}
        <div className="bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-100 dark:border-neutral-800 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider dark:text-white border-b border-neutral-100 dark:border-neutral-800 pb-3 flex items-center gap-1.5">
            <FiCreditCard /> 2. Payment Method
          </h3>
          <div className="space-y-3">
            {["Cash on Delivery", "Razorpay Mock", "Stripe Checkout Mock"].map((method) => (
              <label 
                key={method}
                className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                  paymentMethod === method ? "border-[#E91E63] bg-[#FFF8FA] dark:bg-neutral-850" : "border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-850"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value={method}
                  checked={paymentMethod === method}
                  onChange={() => setPaymentMethod(method)}
                  className="accent-[#E91E63]"
                />
                <span className="text-xs font-bold text-neutral-800 dark:text-neutral-100">{method}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Invoice Overview summary */}
      <div className="space-y-6">
        <div className="bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-100 dark:border-neutral-800 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider dark:text-white border-b border-neutral-100 dark:border-neutral-800 pb-2">Order Summary</h3>
          <div className="space-y-3 text-xs border-b border-neutral-100 dark:border-neutral-800 pb-4">
            {cart.items.map(item => (
              <div key={item._id} className="flex justify-between items-center text-neutral-600 dark:text-neutral-300">
                <span>{item.product.name} (x{item.quantity})</span>
                <span className="font-semibold">₹{Math.round((item.product.price - (item.product.price * (item.product.discount / 100))) * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between text-neutral-500">
              <span>Items Total</span>
              <span>₹{pricing.itemsPrice}</span>
            </div>
            {pricing.discountPrice > 0 && (
              <div className="flex justify-between text-green-600 font-medium">
                <span>Discount</span>
                <span>-₹{Math.round(pricing.discountPrice)}</span>
              </div>
            )}
            <div className="flex justify-between text-neutral-500">
              <span>GST Tax (18%)</span>
              <span>₹{pricing.taxPrice}</span>
            </div>
            <div className="flex justify-between text-neutral-500">
              <span>Shipping</span>
              <span>{pricing.shippingPrice === 0 ? "FREE" : `₹${pricing.shippingPrice}`}</span>
            </div>
            <div className="flex justify-between text-neutral-800 dark:text-white font-extrabold text-sm border-t border-neutral-100 dark:border-neutral-800 pt-3">
              <span>Grand Total</span>
              <span>₹{pricing.totalPrice}</span>
            </div>
          </div>

          <Button onClick={handlePlaceOrder} className="w-full py-3.5 mt-2">
            Confirm & Place Order
          </Button>
        </div>
      </div>
    </div>
  );
};

// Order Success View Component
export const OrderSuccess = () => {
  const location = useLocation();
  const orderId = location.state?.orderId || "MOCK_ORDER_123456";

  return (
    <div className="max-w-md mx-auto text-center py-16 px-4 bg-white dark:bg-neutral-900 rounded-3xl border border-[#E91E63]/10 shadow-xl space-y-6">
      <FiCheckCircle className="w-16 h-16 text-green-500 mx-auto" />
      <div className="space-y-2">
        <h1 className="text-2xl font-black dark:text-white">Order Confirmed!</h1>
        <p className="text-xs text-neutral-500">Thank you for shopping with Ziva Cosmetics. Your order is processing.</p>
      </div>

      <div className="bg-[#FFF8FA] dark:bg-neutral-850 p-4 rounded-2xl text-xs space-y-1.5 text-neutral-600 dark:text-neutral-350">
        <p>Order ID: <strong className="text-neutral-800 dark:text-white font-bold">{orderId}</strong></p>
        <p>Estimated Delivery: <strong className="text-neutral-800 dark:text-white font-bold">2-4 Business Days</strong></p>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row gap-3">
        <Link to={`/profile`} className="flex-1 bg-gold-rose hover:bg-[#C2185B] text-white text-xs font-semibold py-3 rounded-full transition-all">Track My Order</Link>
        <Link to="/shop" className="flex-1 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-white text-neutral-700 text-xs font-semibold py-3 rounded-full transition-all">Continue Shop</Link>
      </div>
    </div>
  );
};
