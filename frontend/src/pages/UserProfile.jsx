import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateProfile } from "../redux/authSlice.js";
import { Button, Input, Loader } from "../components/UIComponents.jsx";
import axios from "axios";
import toast from "react-hot-toast";
import { FiUser, FiMapPin, FiPackage, FiLock, FiCheckCircle } from "react-icons/fi";

export const UserProfile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, loading: authLoading } = useSelector((state) => state.auth);
  
  // Dashboard Sub-navigation Tabs
  const [activeTab, setActiveTab] = useState("profile");

  // Edit profile states
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState("");
  const [avatarFile, setAvatarFile] = useState(null);

  // Address book states
  const [addresses, setAddresses] = useState([]);

  // Orders details states
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    // Load orders
    axios.get("/api/orders/my-orders")
      .then(res => setOrders(res.data))
      .catch(err => console.log(err));

    // Load Address book
    axios.get("/api/users/addresses")
      .then(res => setAddresses(res.data))
      .catch(err => console.log(err));
  }, [user, navigate]);

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    if (password) formData.append("password", password);
    if (avatarFile) formData.append("avatar", avatarFile);

    dispatch(updateProfile(formData))
      .unwrap()
      .then(() => {
        toast.success("Profile updated successfully!");
        setPassword("");
      })
      .catch((err) => toast.error(err || "Failed to update profile"));
  };

  const handleDeleteAddress = async (id) => {
    try {
      const response = await axios.delete(`/api/users/addresses/${id}`);
      setAddresses(response.data);
      toast.success("Address removed");
    } catch (error) {
      toast.error("Failed to delete address");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pb-12">
      {/* Sidebar Nav */}
      <aside className="bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-100 dark:border-neutral-800 h-fit space-y-2">
        <div className="flex items-center gap-3 border-b border-neutral-100 dark:border-neutral-800 pb-4 mb-4">
          {user?.avatar ? (
            <img src={user.avatar} alt="Avatar" className="w-12 h-12 rounded-full object-cover border border-[#E91E63]/25" />
          ) : (
            <div className="w-12 h-12 bg-gold-rose text-white rounded-full flex items-center justify-center font-bold text-lg">{user?.name[0]}</div>
          )}
          <div>
            <h4 className="text-xs font-bold dark:text-white">{user?.name}</h4>
            <p className="text-[10px] text-neutral-400 capitalize">{user?.role} Account</p>
          </div>
        </div>

        {/* Dashboard sub tabs links */}
        {[
          { id: "profile", label: "Edit Profile", icon: FiUser },
          { id: "addresses", label: "Address Book", icon: FiMapPin },
          { id: "orders", label: "My Orders", icon: FiPackage }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setSelectedOrder(null); }}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-xs font-semibold transition-all ${
                activeTab === tab.id 
                  ? "bg-[#E91E63]/10 text-[#E91E63] font-bold" 
                  : "text-neutral-500 hover:bg-[#FFF8FA] dark:text-neutral-300 dark:hover:bg-neutral-800"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </aside>

      {/* Main Tabs Area */}
      <main className="col-span-3 bg-white dark:bg-neutral-900 p-6 md:p-8 rounded-2xl border border-neutral-105 dark:border-neutral-800">
        
        {/* EDIT PROFILE TAB */}
        {activeTab === "profile" && (
          <div className="space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-wider dark:text-white">Profile Details</h3>
            <form onSubmit={handleUpdateProfile} className="space-y-4 max-w-md">
              <div className="flex items-center gap-4">
                {user?.avatar && <img src={user.avatar} alt="Avatar" className="w-16 h-16 rounded-full object-cover border border-neutral-200" />}
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-neutral-500 uppercase">Update Avatar Image</label>
                  <input type="file" onChange={(e) => setAvatarFile(e.target.files[0])} className="text-xs text-neutral-500 block file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#FFF8FA] file:text-[#E91E63] hover:file:bg-[#F8BBD0]" />
                </div>
              </div>

              <Input label="Full Name" placeholder="Jane Doe" value={name} onChange={e => setName(e.target.value)} required />
              <Input label="Email Address" placeholder="name@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
              <Input label="Change Password (Optional)" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
              
              <Button type="submit" variant="primary" disabled={authLoading}>
                {authLoading ? "Saving Changes..." : "Save Profile Details"}
              </Button>
            </form>
          </div>
        )}

        {/* ADDRESS BOOK TAB */}
        {activeTab === "addresses" && (
          <div className="space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-wider dark:text-white">Saved Addresses</h3>
            {addresses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                  <div key={addr._id} className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 space-y-2 relative flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-bold dark:text-white">{addr.fullName} {addr.isDefault && <span className="bg-green-100 text-green-700 text-[8px] font-bold px-1.5 py-0.5 rounded-full ml-2">Default</span>}</p>
                      <p className="text-[10px] text-neutral-500 mt-1 leading-relaxed">{addr.addressLine1}, {addr.city}, {addr.state} - {addr.postalCode}</p>
                      <p className="text-[10px] text-neutral-400 mt-0.5">Phone: {addr.phone}</p>
                    </div>
                    <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800 flex justify-end">
                      <button onClick={() => handleDeleteAddress(addr._id)} className="text-[10px] font-bold text-red-500 hover:underline">Remove</button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-neutral-400">Your address book is empty. Try saving shipping details during checkout!</p>
            )}
          </div>
        )}

        {/* MY ORDERS TAB */}
        {activeTab === "orders" && !selectedOrder && (
          <div className="space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-wider dark:text-white">Order History</h3>
            {orders.length > 0 ? (
              <div className="space-y-4">
                {orders.map((ord) => (
                  <div key={ord._id} className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-850 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="space-y-1">
                      <p className="text-xs font-bold dark:text-white">Order ID: #{ord._id.slice(-8).toUpperCase()}</p>
                      <p className="text-[10px] text-neutral-400">Placed: {new Date(ord.createdAt).toLocaleDateString()}</p>
                      <div className="flex gap-2 items-center pt-1">
                        <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full ${
                          ord.status === "Delivered" ? "bg-green-100 text-green-700" : ord.status === "Cancelled" ? "bg-red-105 text-red-600" : "bg-yellow-100 text-yellow-700"
                        }`}>{ord.status}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                      <span className="text-xs font-extrabold text-[#E91E63]">₹{ord.totalPrice}</span>
                      <button 
                        onClick={() => setSelectedOrder(ord)} 
                        className="text-xs font-semibold text-[#E91E63] hover:underline"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-neutral-400">No orders placed yet.</p>
            )}
          </div>
        )}

        {/* ORDER DETAILS AND TRACKING SUITE */}
        {activeTab === "orders" && selectedOrder && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-3">
              <button onClick={() => setSelectedOrder(null)} className="text-xs font-bold text-neutral-400 hover:text-neutral-700">&larr; Back to List</button>
              <h4 className="text-xs font-bold text-[#E91E63]">Order Details: #{selectedOrder._id}</h4>
            </div>

            {/* Progress / Track bar */}
            <div className="bg-neutral-50 dark:bg-neutral-850 p-6 rounded-2xl">
              <h5 className="text-xs font-bold uppercase tracking-wider mb-4">Track Order Shipment</h5>
              <div className="flex justify-between items-center text-center text-[10px] font-semibold text-neutral-400">
                <div className="space-y-1">
                  <FiCheckCircle className="mx-auto w-5 h-5 text-green-500" />
                  <p className="text-neutral-800 dark:text-white">Placed</p>
                </div>
                <div className="h-0.5 bg-neutral-200 flex-1 mx-2"></div>
                <div className="space-y-1">
                  <FiCheckCircle className={`mx-auto w-5 h-5 ${selectedOrder.status !== "Processing" ? "text-green-500" : "text-neutral-300"}`} />
                  <p className={selectedOrder.status !== "Processing" ? "text-neutral-800 dark:text-white" : ""}>Shipped</p>
                </div>
                <div className="h-0.5 bg-neutral-200 flex-1 mx-2"></div>
                <div className="space-y-1">
                  <FiCheckCircle className={`mx-auto w-5 h-5 ${selectedOrder.status === "Delivered" ? "text-green-500" : "text-neutral-300"}`} />
                  <p className={selectedOrder.status === "Delivered" ? "text-neutral-800 dark:text-white" : ""}>Delivered</p>
                </div>
              </div>
            </div>

            {/* Items table */}
            <div className="space-y-4">
              <h5 className="text-xs font-bold uppercase tracking-wider">Items in Order</h5>
              <div className="space-y-2.5">
                {selectedOrder.orderItems.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-[#FFF8FA] dark:bg-neutral-850 p-3 rounded-xl text-xs">
                    <span>{item.name} (x{item.quantity})</span>
                    <span className="font-bold">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery address details summary */}
            <div className="text-xs space-y-1 border-t border-neutral-100 dark:border-neutral-800 pt-4">
              <p className="font-bold uppercase tracking-wide text-neutral-400 text-[10px]">Deliver To:</p>
              <p className="font-semibold">{selectedOrder.shippingAddress.fullName}</p>
              <p className="text-neutral-500">{selectedOrder.shippingAddress.addressLine1}, {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} - {selectedOrder.shippingAddress.postalCode}</p>
              <p className="text-neutral-500">Phone: {selectedOrder.shippingAddress.phone}</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
export default UserProfile;
