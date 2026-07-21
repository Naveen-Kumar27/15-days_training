import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "./context/ThemeContext.jsx";

// Layout components
import MainLayout from "./layouts/MainLayout.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";

// Pages
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import ProductsPage from "./pages/Products.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import { CartPage, WishlistPage } from "./pages/Cart.jsx";
import { Checkout, OrderSuccess } from "./pages/Checkout.jsx";
import { Login, Signup, ForgotPassword, ResetPassword } from "./pages/AuthPages.jsx";
import UserProfile from "./pages/UserProfile.jsx";
import { AboutUs, ContactUs, FAQ, PrivacyPolicy, TermsAndConditions } from "./pages/StaticPages.jsx";
import { BlogList, BlogDetails, OffersPage } from "./pages/ContentPages.jsx";
import NotFound from "./pages/NotFound.jsx";

// Admin components
import { 
  AdminDashboard, 
  ManageProducts, 
  ManageCategories, 
  ManageOrders, 
  ManageUsers, 
  ManageCoupons, 
  ManageReviews 
} from "./pages/AdminPages.jsx";

const App = () => {
  return (
    <ThemeProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
        <Routes>
          {/* USER MAIN ROUTING */}
          <Route path="/" element={<MainLayout><Home /></MainLayout>} />
          <Route path="/shop" element={<MainLayout><Shop /></MainLayout>} />
          <Route path="/products" element={<MainLayout><ProductsPage /></MainLayout>} />
          <Route path="/product/:id" element={<MainLayout><ProductDetails /></MainLayout>} />
          <Route path="/cart" element={<MainLayout><CartPage /></MainLayout>} />
          <Route path="/wishlist" element={<MainLayout><WishlistPage /></MainLayout>} />
          <Route path="/checkout" element={<MainLayout><Checkout /></MainLayout>} />
          <Route path="/order-success" element={<MainLayout><OrderSuccess /></MainLayout>} />
          <Route path="/login" element={<MainLayout><Login /></MainLayout>} />
          <Route path="/signup" element={<MainLayout><Signup /></MainLayout>} />
          <Route path="/forgot-password" element={<MainLayout><ForgotPassword /></MainLayout>} />
          <Route path="/reset-password/:token" element={<MainLayout><ResetPassword /></MainLayout>} />
          <Route path="/profile" element={<MainLayout><UserProfile /></MainLayout>} />
          <Route path="/about" element={<MainLayout><AboutUs /></MainLayout>} />
          <Route path="/contact" element={<MainLayout><ContactUs /></MainLayout>} />
          <Route path="/faq" element={<MainLayout><FAQ /></MainLayout>} />
          <Route path="/privacy-policy" element={<MainLayout><PrivacyPolicy /></MainLayout>} />
          <Route path="/terms-conditions" element={<MainLayout><TermsAndConditions /></MainLayout>} />
          <Route path="/blog" element={<MainLayout><BlogList /></MainLayout>} />
          <Route path="/blog/:id" element={<MainLayout><BlogDetails /></MainLayout>} />
          <Route path="/offers" element={<MainLayout><OffersPage /></MainLayout>} />

          {/* ADMIN CONSOLE ROUTING */}
          <Route path="/admin/dashboard" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
          <Route path="/admin/products" element={<AdminLayout><ManageProducts /></AdminLayout>} />
          <Route path="/admin/categories" element={<AdminLayout><ManageCategories /></AdminLayout>} />
          <Route path="/admin/orders" element={<AdminLayout><ManageOrders /></AdminLayout>} />
          <Route path="/admin/users" element={<AdminLayout><ManageUsers /></AdminLayout>} />
          <Route path="/admin/coupons" element={<AdminLayout><ManageCoupons /></AdminLayout>} />
          <Route path="/admin/reviews" element={<AdminLayout><ManageReviews /></AdminLayout>} />

          {/* Fallback 404 */}
          <Route path="/404" element={<MainLayout><NotFound /></MainLayout>} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
