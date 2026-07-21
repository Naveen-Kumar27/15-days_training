import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../redux/authSlice.js";
import { 
  FiGrid, FiShoppingBag, FiUsers, FiTag, FiStar, FiFileText, 
  FiLogOut, FiHome, FiSliders
} from "react-icons/fi";

export const AdminLayout = ({ children }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);

  // Fallback check
  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFF8FA] p-4 text-center">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-sm w-full border border-[#E91E63]/10">
          <h2 className="text-xl font-bold text-red-500 mb-2">Access Denied</h2>
          <p className="text-neutral-500 text-sm mb-6">You must be logged in as an Administrator to view this page.</p>
          <Link to="/login" className="block w-full bg-gold-rose text-white text-sm font-semibold py-2.5 rounded-full hover:bg-[#C2185B] transition-all">Go to Login</Link>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  const navItems = [
    { label: "Dashboard", path: "/admin/dashboard", icon: FiGrid },
    { label: "Products", path: "/admin/products", icon: FiShoppingBag },
    { label: "Categories", path: "/admin/categories", icon: FiSliders },
    { label: "Orders", path: "/admin/orders", icon: FiFileText },
    { label: "Users", path: "/admin/users", icon: FiUsers },
    { label: "Coupons", path: "/admin/coupons", icon: FiTag },
    { label: "Reviews", path: "/admin/reviews", icon: FiStar }
  ];

  return (
    <div className="min-h-screen flex bg-[#FFEBF0] dark:bg-[#FFEBF0] transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-[#FFEBF0] border-r border-[#E91E63]/10 flex flex-col justify-between hidden md:flex">
        <div>
          {/* Header branding */}
          <div className="p-6 border-b border-[#E91E63]/10">
            <Link to="/" className="text-lg font-extrabold text-[#E91E63] dark:text-[#E91E63] uppercase tracking-wider">
              Ziva Console
            </Link>
            <p className="text-[10px] text-neutral-400 mt-0.5">Luxury Store Management</p>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive 
                      ? "bg-gold-rose text-white shadow-md shadow-[#E91E63]/15" 
                      : "text-neutral-500 dark:text-neutral-700 hover:bg-[#FFF8FA] dark:hover:bg-white hover:text-[#E91E63] dark:hover:text-[#E91E63]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-[#E91E63]/10 space-y-2">
          <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-neutral-600 dark:text-neutral-700 hover:bg-neutral-100 dark:hover:bg-white transition-all">
            <FiHome className="w-4 h-4" />
            Back to Shop
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-100 transition-all"
          >
            <FiLogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 bg-white dark:bg-[#FFEBF0] border-b border-[#E91E63]/10 flex items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-1 bg-red-100 text-[#E91E63] rounded-full uppercase tracking-wider">Admin Mode</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-700">Welcome, {user.name}</span>
            {user.avatar ? (
              <img src={user.avatar} alt="Admin avatar" className="w-8 h-8 rounded-full object-cover border border-[#E91E63]/25" />
            ) : (
              <div className="w-8 h-8 bg-gold-rose text-white rounded-full flex items-center justify-center text-xs font-bold">{user.name[0]}</div>
            )}
          </div>
        </header>

        {/* Content Wrapper */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 bg-[#FFF8FA] dark:bg-[#FFEBF0]">
          <div className="max-w-6xl mx-auto space-y-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
