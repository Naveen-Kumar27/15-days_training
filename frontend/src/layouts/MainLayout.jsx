import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../redux/authSlice.js";
import { 
  FiSearch, FiHeart, FiShoppingBag, FiUser, FiLogOut, 
  FiMenu, FiX, FiPercent, FiChevronDown
} from "react-icons/fi";

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { cart, wishlist } = useSelector((state) => state.cart);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const cartCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
  const wishCount = wishlist?.products?.length || 0;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 glass transition-all duration-300 border-b border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-22">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-2xl font-black tracking-widest bg-gradient-to-r from-primary to-[#B28FCE] bg-clip-text text-transparent uppercase transition-all duration-300 group-hover:scale-105">
              Ziva
            </span>
            <span className="text-xs font-semibold text-neutral-400 uppercase tracking-widest hidden sm:inline-block">Cosmetics</span>
          </Link>

          {/* Search bar */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex relative flex-1 max-w-md mx-8">
            <input
              type="text"
              placeholder="Search premium luxury beauty products..."
              className="w-full bg-white border border-primary/20 focus:border-primary text-xs px-5 py-3 pl-11 rounded-full outline-none transition-all duration-300 focus:ring-2 focus:ring-primary/10 shadow-inner placeholder:text-black placeholder:opacity-85"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="absolute left-4 top-3.5 text-primary-hover hover:text-primary">
              <FiSearch className="w-4 h-4" />
            </button>
          </form>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link to="/" className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors relative group py-2">
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </Link>
            
            {/* Mega Menu Toggle */}
            <div className="relative">
              <button 
                onClick={() => setMegaMenuOpen(!megaMenuOpen)}
                className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors py-2"
              >
                Categories <FiChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${megaMenuOpen ? "rotate-180" : ""}`} />
              </button>
              
              {megaMenuOpen && (
                <div className="absolute top-10 -left-12 w-64 bg-white rounded-2xl shadow-2xl p-4 grid grid-cols-1 gap-1 border border-primary/10 animate-fade-in z-50">
                  <Link to="/shop?category=Makeup" onClick={() => setMegaMenuOpen(false)} className="p-3 hover:bg-[#FFF8FA] rounded-xl text-xs text-primary font-bold tracking-wider transition-colors">💄 MAKEUP</Link>
                  <Link to="/shop?category=Skincare" onClick={() => setMegaMenuOpen(false)} className="p-3 hover:bg-[#FFF8FA] rounded-xl text-xs text-primary font-bold tracking-wider transition-colors">🌸 SKINCARE</Link>
                  <Link to="/shop?category=Haircare" onClick={() => setMegaMenuOpen(false)} className="p-3 hover:bg-[#FFF8FA] rounded-xl text-xs text-primary font-bold tracking-wider transition-colors">🌿 HAIRCARE</Link>
                  <Link to="/shop?category=Fragrance" onClick={() => setMegaMenuOpen(false)} className="p-3 hover:bg-[#FFF8FA] rounded-xl text-xs text-primary font-bold tracking-wider transition-colors">✨ FRAGRANCE</Link>
                </div>
              )}
            </div>

            <Link to="/shop" className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors relative group py-2">
              Shop
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/products" className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors relative group py-2">
              Products
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/offers" className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-primary-hover hover:text-primary transition-colors relative group py-2">
              <FiPercent /> Offers
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-hover transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/blog" className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors relative group py-2">
              Blog
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </nav>

          {/* Action icons */}
          <div className="flex items-center gap-3">
            <Link to="/wishlist" className="relative p-2.5 rounded-full hover:bg-[#FFF8FA] text-primary-hover transition-colors active:scale-95">
              <FiHeart className="w-5 h-5" />
              {wishCount > 0 && (
                <span className="absolute top-1 right-1 bg-primary text-white text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold animate-pulse-glow">
                  {wishCount}
                </span>
              )}
            </Link>

            <Link to="/cart" className="relative p-2.5 rounded-full hover:bg-[#FFF8FA] text-primary-hover transition-colors active:scale-95">
              <FiShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-primary text-white text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold animate-pulse-glow">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-2">
                <Link to={user.role === "admin" ? "/admin/dashboard" : "/profile"} className="flex items-center gap-1.5 hover:text-primary text-primary-hover transition-colors text-xs font-semibold uppercase tracking-wider">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover border border-primary/20" />
                  ) : (
                    <FiUser className="w-5 h-5" />
                  )}
                  <span className="hidden sm:inline">{user.name.split(" ")[0]}</span>
                </Link>
                <button onClick={handleLogout} className="p-2.5 rounded-full hover:bg-rose-50 text-red-500 transition-colors active:scale-95">
                  <FiLogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link to="/login" className="flex items-center gap-1.5 bg-gold-rose hover:bg-primary-hover text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-full transition-all duration-300 shadow-md active:scale-95">
                <FiUser className="w-4 h-4" /> Sign In
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-full hover:bg-[#FFF8FA] text-primary-hover transition-colors active:scale-95"
            >
              {mobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-primary/10 bg-white px-6 py-8 space-y-6 animate-fade-in shadow-xl">
          <form onSubmit={handleSearchSubmit} className="relative flex w-full">
            <input
              type="text"
              placeholder="Search makeup, beauty..."
              className="w-full bg-white border border-primary/20 text-xs px-5 py-3 pl-11 rounded-full outline-none focus:border-primary placeholder:text-black placeholder:opacity-85"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <FiSearch className="absolute left-4 top-3.5 text-primary-hover w-4 h-4" />
          </form>

          <div className="grid grid-cols-2 gap-6 pt-2">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-xs font-bold uppercase tracking-widest hover:text-primary">Home</Link>
            <Link to="/shop" onClick={() => setMobileMenuOpen(false)} className="text-xs font-bold uppercase tracking-widest hover:text-primary">Shop</Link>
            <Link to="/products" onClick={() => setMobileMenuOpen(false)} className="text-xs font-bold uppercase tracking-widest hover:text-primary">Products</Link>
            <Link to="/offers" onClick={() => setMobileMenuOpen(false)} className="text-xs font-bold uppercase tracking-widest text-primary-hover">Offers</Link>
            <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className="text-xs font-bold uppercase tracking-widest hover:text-primary">Blog</Link>
          </div>
        </div>
      )}
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white text-neutral-600 pt-20 pb-10 border-t border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        {/* Brand & Summary */}
        <div className="space-y-4">
          <h3 className="text-2xl font-black tracking-widest uppercase bg-gradient-to-r from-primary to-[#B28FCE] bg-clip-text text-transparent">
            Ziva
          </h3>
          <p className="text-xs text-neutral-500 leading-relaxed max-w-sm">
            Unveil your inner radiance with our luxury cosmetics collection. Exquisitely formulated, premium, cruelty-free, and crafted for modern aesthetics.
          </p>
        </div>

        {/* Useful Links */}
        <div>
          <h4 className="text-neutral-900 text-xs font-bold mb-5 tracking-widest uppercase">Discover</h4>
          <ul className="space-y-3.5 text-xs text-neutral-600">
            <li><Link to="/products" className="hover:text-primary transition-colors">Products Collection</Link></li>
            <li><Link to="/shop" className="hover:text-primary transition-colors">Cosmetics Catalog</Link></li>
            <li><Link to="/about" className="hover:text-primary transition-colors">Our Brand Story</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Get In Touch</Link></li>
            <li><Link to="/faq" className="hover:text-primary transition-colors">FAQs & Support</Link></li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h4 className="text-neutral-900 text-xs font-bold mb-5 tracking-widest uppercase">Legal Policies</h4>
          <ul className="space-y-3.5 text-xs text-neutral-600">
            <li><Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms-conditions" className="hover:text-primary transition-colors">Terms of Use</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h4 className="text-neutral-900 text-xs font-bold tracking-widest uppercase">Ziva Concierge</h4>
          <p className="text-xs text-neutral-550 leading-relaxed">
            Email: concierge@zivacosmetics.com<br />
            Phone: +1 800 ZIVA BEAUTY<br />
            Hours: 9 AM - 6 PM (EST)
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-neutral-100 text-center text-xs text-neutral-450">
        &copy; {new Date().getFullYear()} Ziva Cosmetics. Crafted with premium standards. All Rights Reserved.
      </div>
    </footer>
  );
};

export const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-white transition-colors duration-300">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
