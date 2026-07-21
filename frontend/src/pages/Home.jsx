import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/productSlice.js";
import { ProductCard, Loader } from "../components/UIComponents.jsx";
import axios from "axios";
import toast from "react-hot-toast";
import { FiPercent, FiShoppingBag, FiTruck, FiCornerUpLeft, FiActivity } from "react-icons/fi";

export const Home = () => {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    dispatch(fetchProducts({ limit: 9 }));
    axios.get("/api/products/categories")
      .then(res => setCategories(res.data.slice(0, 4)))
      .catch(err => console.log(err));
  }, [dispatch]);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    try {
      await axios.post("/api/content/newsletter", { email: newsletterEmail });
      toast.success("Subscribed successfully!");
      setNewsletterEmail("");
    } catch (error) {
      toast.error(error.response?.data?.message || "Already subscribed");
    }
  };

  return (
    <div className="space-y-20 pb-16">
      {/* 1. Hero Banner */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#F8BBD0]/60 via-[#FFF8FA] to-[#FAF2F3] p-8 md:p-20 flex flex-col md:flex-row items-center justify-between border border-primary/10 shadow-xl">
        <div className="max-w-xl space-y-6 text-center md:text-left z-10">
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest bg-white px-4 py-2 rounded-full shadow-sm border border-primary/10">
            Luxury Skincare & Cosmetics
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-neutral-900 tracking-tight leading-tight">
            Reveal Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#B28FCE]">True Glow</span>
          </h1>
          <p className="text-xs md:text-sm text-neutral-600 leading-relaxed max-w-md">
            Formulated using pure organic extracts and premium science. Elevate your daily skincare & makeup routine today.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
            <a href="/shop" className="inline-block bg-gold-rose hover:bg-primary-hover text-white text-xs md:text-sm font-bold px-10 py-4 rounded-full transition-all duration-300 shadow-lg active:scale-95">
              Explore Collection
            </a>
            <a href="/about" className="text-xs md:text-sm font-semibold text-neutral-700 hover:text-primary transition-colors">
              Our Story &rarr;
            </a>
          </div>
        </div>
        <div className="mt-12 md:mt-0 flex justify-center z-10">
          <div className="relative w-[200px] h-[200px] rounded-full overflow-hidden border-8 border-white shadow-2xl float-element">
            <img 
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80" 
              alt="Premium Cosmetics" 
              className="w-full h-full object-cover scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Services Value Proposition */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: FiTruck, title: "Free Shipping", desc: "On all orders over ₹499" },
          { icon: FiCornerUpLeft, title: "Easy Returns", desc: "14-Day simple refund policy" },
          { icon: FiActivity, title: "Cruelty Free", desc: "100% Certified vegan formulas" },
          { icon: FiPercent, title: "Exclusive Rewards", desc: "Sign up and get discounts" }
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-neutral-100 flex items-center gap-4 hover-gold-glow transition-all duration-300">
            <div className="p-3.5 bg-[#FFF8FA] rounded-xl">
              <item.icon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-neutral-800 uppercase tracking-wider">{item.title}</h4>
              <p className="text-[11px] text-neutral-400 mt-0.5">{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* 2. Featured Categories */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-neutral-900 tracking-tight">Shop by Category</h2>
          <p className="text-xs text-neutral-500 max-w-md mx-auto">Discover premium selections optimized for your daily routine</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {(categories.length > 0 ? categories : [
            { _id: "makeup", name: "Makeup", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=400&q=80" },
            { _id: "skincare", name: "Skincare", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=400&q=80" },
            { _id: "haircare", name: "Haircare", image: "https://images.unsplash.com/photo-1527799822367-a23354e09440?auto=format&fit=crop&w=400&q=80" },
            { _id: "fragrance", name: "Fragrance", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=400&q=80" }
          ]).map((cat) => (
            <a 
              key={cat._id}
              href={`/shop?category=${cat.name}`}
              className="relative h-56 rounded-2xl overflow-hidden group border border-primary/10 shadow-md hover-gold-glow block"
            >
              <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex flex-col justify-end p-5">
                <span className="text-xs font-semibold text-[#F8BBD0] uppercase tracking-widest mb-1">Explore</span>
                <span className="text-sm font-extrabold text-white tracking-wide uppercase">{cat.name}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 3. Trending & Featured Products */}
      <section className="space-y-8">
        <div className="flex items-end justify-between border-b border-primary/10 pb-4">
          <div className="space-y-1">
            <h2 className="text-2xl md:text-3xl font-extrabold text-neutral-900 tracking-tight">Trending Products</h2>
            <p className="text-xs text-neutral-500">Most popular beauty items curated this week</p>
          </div>
          <a href="/shop" className="text-xs font-bold text-primary hover:text-primary-hover hover:underline uppercase tracking-wider">
            View All &rarr;
          </a>
        </div>

        {loading ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {products.length > 0 ? (
              products.map((prod) => <ProductCard key={prod._id} product={prod} />)
            ) : (
              <div className="col-span-4 text-center py-12 text-neutral-500 text-sm">
                No products found. Start listing items in the Admin Dashboard!
              </div>
            )}
          </div>
        )}
      </section>

      {/* Flash Sale Banner */}
      <section className="rounded-3xl bg-white text-neutral-800 p-8 md:p-16 flex flex-col lg:flex-row justify-between items-center gap-8 border border-primary/25 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-0"></div>
        <div className="space-y-4 max-w-xl text-center lg:text-left z-10">
          <span className="bg-primary text-white text-[10px] font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-widest shadow-sm animate-pulse">
            Flash Sale
          </span>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-tight">Today's Deals: 30% Off</h2>
          <p className="text-xs md:text-sm text-neutral-500 leading-relaxed">
            Exclusive premium collections are on sale for the next 24 hours. Free premium shipping automatically applied at checkout!
          </p>
        </div>
        <div className="z-10">
          <a href="/shop" className="bg-primary hover:bg-primary-hover text-white text-xs md:text-sm font-bold px-10 py-4 rounded-full transition-all duration-300 shadow-lg block active:scale-95">
            Shop Sale Now
          </a>
        </div>
      </section>

      {/* 4. Newsletter Subscribe */}
      <section className="rounded-3xl bg-gradient-to-tr from-[#F8BBD0]/20 via-[#FAF2F3] to-[#FFF8FA]/10 p-8 md:p-16 text-center max-w-4xl mx-auto border border-primary/10 shadow-lg">
        <div className="space-y-6 max-w-xl mx-auto">
          <span className="text-primary text-[10px] font-extrabold tracking-widest uppercase">The Club</span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-neutral-900 tracking-tight">Join the Ziva Club</h2>
          <p className="text-xs text-neutral-500 leading-relaxed">
            Subscribe to receive premium beauty alerts, custom coupon codes, product drop news, and secret guides!
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 pt-2">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 bg-white border border-primary/20 text-xs px-6 py-4 rounded-full outline-none focus:border-primary shadow-inner placeholder:text-black placeholder:opacity-85"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              required
            />
            <button type="submit" className="bg-gold-rose hover:bg-primary-hover text-white font-bold text-xs px-8 py-4 rounded-full transition-all active:scale-95 shadow-md">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
