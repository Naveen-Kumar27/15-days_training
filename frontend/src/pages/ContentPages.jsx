import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Loader } from "../components/UIComponents.jsx";
import axios from "axios";

// 1. BLOGS LISTING PAGE
export const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("/api/content/blogs")
      .then(res => {
        setBlogs(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-8 pb-12">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold uppercase bg-gradient-to-r from-primary to-[#B28FCE] bg-clip-text text-transparent">Ziva Beauty Blog</h1>
        <p className="text-xs text-neutral-400">Premium skincare & cosmetics guides curated by beauty experts</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {(blogs.length > 0 ? blogs : [
          { _id: "b1", title: "5 Organic Skincare Secrets for Radiant Skin", summary: "Discover how plant-based organic formulations can revive dry skin without chemical irritants.", author: "Concierge Team", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80", createdAt: new Date() },
          { _id: "b2", title: "Summer Cosmetics Drop: Matte vs Glow Makeup", summary: "We breakdown the pros and cons of lightweight matte foundation palettes for daily wear.", author: "Cosmetic Lab", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80", createdAt: new Date() }
        ]).map((blog) => (
          <div key={blog._id} className="bg-[#FFEBF0] dark:bg-[#3D1A24] border border-primary/10 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between">
            <div>
              <img src={blog.image} alt={blog.title} className="w-full h-48 object-cover" />
              <div className="p-5 space-y-2">
                <span className="text-[9px] font-bold text-primary dark:text-[#FF85A2] uppercase tracking-widest">{blog.author}</span>
                <h3 className="text-xs font-bold text-neutral-800 dark:text-neutral-100 hover:text-primary-hover line-clamp-2">{blog.title}</h3>
                <p className="text-[11px] text-neutral-600 dark:text-neutral-300 leading-relaxed">{blog.summary}</p>
              </div>
            </div>
            <div className="p-5 pt-0">
              <Link to={`/blog/${blog._id}`} className="text-xs font-bold text-primary dark:text-[#FF5A80] hover:underline">Read Article &rarr;</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 2. BLOG DETAILS PAGE
export const BlogDetails = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`/api/content/blogs/${id}`)
      .then(res => {
        setBlog(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <Loader />;
  if (!blog) {
    return (
      <div className="text-center py-16 text-neutral-500">
        Blog post not found. Check again later.
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      <img src={blog.image} alt={blog.title} className="w-full h-80 object-cover rounded-3xl" />
      <div className="space-y-2">
        <h1 className="text-2xl font-black dark:text-white leading-tight">{blog.title}</h1>
        <p className="text-[10px] text-neutral-400 font-semibold uppercase">By {blog.author} - {new Date(blog.createdAt).toLocaleDateString()}</p>
      </div>
      <p className="text-xs text-neutral-600 dark:text-neutral-350 leading-relaxed whitespace-pre-line">{blog.content}</p>
    </div>
  );
};

// 3. OFFERS / DISCOUNTS PAGE
export const OffersPage = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("/api/orders/coupons")
      .then(res => {
        setCoupons(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-8 pb-12">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold uppercase bg-gradient-to-r from-primary to-[#B28FCE] bg-clip-text text-transparent">Special Promotions</h1>
        <p className="text-xs text-neutral-400">Apply coupon codes at checkout to claim premium luxury discounts</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {(coupons.length > 0 ? coupons : [
          { _id: "c1", code: "WELCOME10", discountPercent: 10, expiryDate: new Date(Date.now() + 86400000 * 30) },
          { _id: "c2", code: "ZIVAGLOW20", discountPercent: 20, expiryDate: new Date(Date.now() + 86400000 * 15) }
        ]).map((coupon) => (
          <div key={coupon._id} className="bg-[#FFF8FA] dark:bg-[#3D1A24] border-2 border-dashed border-[#E91E63]/40 p-6 rounded-3xl relative overflow-hidden flex justify-between items-center">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-neutral-450 dark:text-[#F8BBD0] uppercase tracking-widest">Discount Code</span>
              <h3 className="text-2xl font-black text-[#E91E63] dark:text-[#FF85A2] uppercase tracking-wide">{coupon.code}</h3>
              <p className="text-[10px] text-neutral-600 dark:text-neutral-300">Save {coupon.discountPercent}% off all checkout items.</p>
            </div>
            <div className="text-right">
              <span className="text-[9px] bg-[#E91E63]/10 dark:bg-[#E91E63]/25 text-[#E91E63] dark:text-[#FF85A2] px-3 py-1.5 rounded-full font-bold uppercase block tracking-wider">Active</span>
              <span className="text-[8px] text-neutral-450 dark:text-[#F8BBD0] block mt-2">Expires {new Date(coupon.expiryDate).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
