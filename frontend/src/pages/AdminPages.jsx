import React, { useEffect, useState } from "react";
import { Button, Input, Loader } from "../components/UIComponents.jsx";
import axios from "axios";
import toast from "react-hot-toast";
import { FiTrendingUp, FiShoppingBag, FiUsers, FiFileText, FiTrash, FiCheckCircle } from "react-icons/fi";

// 1. ADMIN DASHBOARD / ANALYTICS
export const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("/api/orders/analytics")
      .then(res => {
        setStats(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold dark:text-neutral-800 uppercase tracking-wider">Analytics Overview</h2>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-[#FFEBF0] p-6 rounded-2xl border border-neutral-100 dark:border-pink-200 space-y-2">
          <FiTrendingUp className="text-[#E91E63] w-6 h-6" />
          <h4 className="text-[10px] font-bold text-neutral-400 uppercase">Total Sales Revenue</h4>
          <p className="text-lg font-black dark:text-neutral-800">₹{stats?.totalSales || 0}</p>
        </div>
        <div className="bg-white dark:bg-[#FFEBF0] p-6 rounded-2xl border border-neutral-100 dark:border-pink-200 space-y-2">
          <FiShoppingBag className="text-[#E91E63] w-6 h-6" />
          <h4 className="text-[10px] font-bold text-neutral-400 uppercase">Products catalog</h4>
          <p className="text-lg font-black dark:text-neutral-800">{stats?.productsCount || 0}</p>
        </div>
        <div className="bg-white dark:bg-[#FFEBF0] p-6 rounded-2xl border border-neutral-100 dark:border-pink-200 space-y-2">
          <FiFileText className="text-[#E91E63] w-6 h-6" />
          <h4 className="text-[10px] font-bold text-neutral-400 uppercase">Total Orders placed</h4>
          <p className="text-lg font-black dark:text-neutral-800">{stats?.ordersCount || 0}</p>
        </div>
        <div className="bg-white dark:bg-[#FFEBF0] p-6 rounded-2xl border border-neutral-100 dark:border-pink-200 space-y-2">
          <FiUsers className="text-[#E91E63] w-6 h-6" />
          <h4 className="text-[10px] font-bold text-neutral-400 uppercase">Registered Customers</h4>
          <p className="text-lg font-black dark:text-neutral-800">{stats?.usersCount || 0}</p>
        </div>
      </div>
    </div>
  );
};

// 2. PRODUCT MANAGEMENT (CRUD)
export const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal toggle fields
  const [editProduct, setEditProduct] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  // Form Fields
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("0");
  const [stock, setStock] = useState("");
  const [sku, setSku] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [skinType, setSkinType] = useState("All Skin Types");
  const [ingredients, setIngredients] = useState("");
  const [benefits, setBenefits] = useState("");
  const [usageInstructions, setUsageInstructions] = useState("");

  const loadProducts = () => {
    axios.get("/api/products?limit=100")
      .then(res => {
        setProducts(res.data.products);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name, 
        brand, 
        category, 
        price: Number(price), 
        discount: Number(discount), 
        stock: Number(stock), 
        sku, 
        description,
        skinType,
        ingredients,
        benefits,
        usageInstructions,
        images: imageUrl ? [imageUrl] : undefined
      };
      await axios.post("/api/products", payload);
      toast.success("Product created successfully!");
      setShowAddForm(false);
      // Clear fields
      setName("");
      setBrand("");
      setCategory("");
      setPrice("");
      setDiscount("0");
      setStock("");
      setSku("");
      setDescription("");
      setImageUrl("");
      setIngredients("");
      setBenefits("");
      setUsageInstructions("");
      loadProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create product");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`/api/products/${editProduct._id}`, editProduct);
      toast.success("Product updated successfully!");
      setEditProduct(null);
      loadProducts();
    } catch (error) {
      toast.error("Failed to update product");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await axios.delete(`/api/products/${id}`);
      toast.success("Product deleted successfully!");
      loadProducts();
    } catch (error) {
      toast.error("Failed to delete product");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold dark:text-neutral-800 uppercase tracking-wider">Manage Products</h2>
        <Button onClick={() => setShowAddForm(true)} variant="primary">Add Product</Button>
      </div>

      {/* Add Product Form Modal */}
      {showAddForm && (
        <div className="bg-white p-6 rounded-2xl border border-neutral-100 space-y-4 shadow-lg animate-fade-in">
          <h3 className="text-sm font-bold uppercase text-neutral-800">Add New Product</h3>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Name" value={name} onChange={e => setName(e.target.value)} required />
              <Input label="Brand" value={brand} onChange={e => setBrand(e.target.value)} required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Input label="Category" value={category} onChange={e => setCategory(e.target.value)} required />
              <Input label="Price (₹)" type="number" value={price} onChange={e => setPrice(e.target.value)} required />
              <Input label="Discount (%)" type="number" value={discount} onChange={e => setDiscount(e.target.value)} required />
              <Input label="Stock" type="number" value={stock} onChange={e => setStock(e.target.value)} required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input label="SKU" value={sku} onChange={e => setSku(e.target.value)} required />
              <Input label="Skin Type" value={skinType} onChange={e => setSkinType(e.target.value)} placeholder="All Skin Types" />
              <Input label="Image URL" value={imageUrl} onChange={e => setImageUrl(e.target.value)} placeholder="https://images.unsplash.com/..." />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-600 block">Product Description</label>
              <textarea placeholder="Product Description..." value={description} onChange={e => setDescription(e.target.value)} className="w-full bg-white border border-neutral-200 text-xs px-3 py-2 rounded-xl outline-none placeholder:text-black placeholder:opacity-85" required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input label="Ingredients" value={ingredients} onChange={e => setIngredients(e.target.value)} placeholder="Water, Glycerin, etc." />
              <Input label="Benefits" value={benefits} onChange={e => setBenefits(e.target.value)} placeholder="Hydrates skin, brightens complexion" />
              <Input label="Usage Instructions" value={usageInstructions} onChange={e => setUsageInstructions(e.target.value)} placeholder="Apply 2 drops twice daily" />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button onClick={() => setShowAddForm(false)} variant="secondary">Cancel</Button>
              <Button type="submit" variant="primary">Save Product</Button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Product Modal */}
      {editProduct && (
        <div className="bg-white p-6 rounded-2xl border border-neutral-100 space-y-4 shadow-lg animate-fade-in">
          <h3 className="text-sm font-bold uppercase text-neutral-800">Edit Product details</h3>
          <form onSubmit={handleUpdate} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Name" value={editProduct.name} onChange={e => setEditProduct({ ...editProduct, name: e.target.value })} required />
              <Input label="Brand" value={editProduct.brand} onChange={e => setEditProduct({ ...editProduct, brand: e.target.value })} required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Input label="Category" value={editProduct.category} onChange={e => setEditProduct({ ...editProduct, category: e.target.value })} required />
              <Input label="Price (₹)" type="number" value={editProduct.price} onChange={e => setEditProduct({ ...editProduct, price: e.target.value })} required />
              <Input label="Discount (%)" type="number" value={editProduct.discount !== undefined ? editProduct.discount : 0} onChange={e => setEditProduct({ ...editProduct, discount: e.target.value })} required />
              <Input label="Stock" type="number" value={editProduct.stock} onChange={e => setEditProduct({ ...editProduct, stock: e.target.value })} required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input label="SKU" value={editProduct.sku} onChange={e => setEditProduct({ ...editProduct, sku: e.target.value })} required />
              <Input label="Skin Type" value={editProduct.skinType || ""} onChange={e => setEditProduct({ ...editProduct, skinType: e.target.value })} />
              <Input label="Image URL" value={editProduct.images ? editProduct.images[0] : ""} onChange={e => setEditProduct({ ...editProduct, images: [e.target.value] })} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-600 block">Product Description</label>
              <textarea placeholder="Product Description..." value={editProduct.description} onChange={e => setEditProduct({ ...editProduct, description: e.target.value })} className="w-full bg-white border border-neutral-200 text-xs px-3 py-2 rounded-xl outline-none" required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input label="Ingredients" value={editProduct.ingredients || ""} onChange={e => setEditProduct({ ...editProduct, ingredients: e.target.value })} />
              <Input label="Benefits" value={editProduct.benefits || ""} onChange={e => setEditProduct({ ...editProduct, benefits: e.target.value })} />
              <Input label="Usage Instructions" value={editProduct.usageInstructions || ""} onChange={e => setEditProduct({ ...editProduct, usageInstructions: e.target.value })} />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button onClick={() => setEditProduct(null)} variant="secondary">Cancel</Button>
              <Button type="submit" variant="primary">Update Product</Button>
            </div>
          </form>
        </div>
      )}

      {/* Products list Table */}
      <div className="bg-white dark:bg-[#FFEBF0] rounded-2xl border border-neutral-100 dark:border-pink-200 overflow-x-auto">
        <table className="w-full text-xs text-left text-neutral-800 dark:text-neutral-800">
          <thead className="bg-[#FFF8FA] dark:bg-pink-100 uppercase text-neutral-500 font-bold border-b border-neutral-100 dark:border-pink-200">
            <tr>
              <th className="p-4">SKU</th>
              <th className="p-4">Name</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Stock</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(prod => (
              <tr key={prod._id} className="border-b border-neutral-100 dark:border-pink-200">
                <td className="p-4 font-bold uppercase">{prod.sku}</td>
                <td className="p-4 font-semibold">{prod.name}</td>
                <td className="p-4">{prod.category}</td>
                <td className="p-4">₹{prod.price}</td>
                <td className="p-4">{prod.stock}</td>
                <td className="p-4 flex justify-end gap-2">
                  <button onClick={() => setEditProduct(prod)} className="text-[#E91E63] hover:underline font-bold">Edit</button>
                  <button onClick={() => handleDelete(prod._id)} className="text-red-500 hover:underline font-bold">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// 3. CATEGORIES MANAGEMENT
export const ManageCategories = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const loadCategories = () => {
    axios.get("/api/products/categories")
      .then(res => setCategories(res.data));
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/products/categories", { name, description });
      toast.success("Category added successfully!");
      setName("");
      setDescription("");
      loadCategories();
    } catch (error) {
      toast.error("Failed to add category");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await axios.delete(`/api/products/categories/${id}`);
      toast.success("Category deleted");
      loadCategories();
    } catch (error) {
      toast.error("Failed to delete category");
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Create form */}
      <div className="bg-white dark:bg-[#FFEBF0] p-6 rounded-2xl border border-neutral-100 dark:border-pink-200 space-y-4 h-fit">
        <h3 className="text-xs font-bold uppercase dark:text-neutral-800">Add Category</h3>
        <form onSubmit={handleCreate} className="space-y-4">
          <Input label="Category Name" value={name} onChange={e => setName(e.target.value)} required />
          <Input label="Description" value={description} onChange={e => setDescription(e.target.value)} required />
          <Button type="submit" variant="primary" className="w-full">Create Category</Button>
        </form>
      </div>

      {/* List categories */}
      <div className="md:col-span-2 bg-white dark:bg-[#FFEBF0] p-6 rounded-2xl border border-neutral-100 dark:border-pink-200 space-y-4">
        <h3 className="text-xs font-bold uppercase dark:text-neutral-800">Active Categories</h3>
        <div className="space-y-3">
          {categories.map((cat) => (
            <div key={cat._id} className="flex justify-between items-center p-3.5 bg-[#FFF8FA] rounded-xl text-xs">
              <div>
                <p className="font-bold text-neutral-800">{cat.name}</p>
                <p className="text-[10px] text-neutral-400 font-semibold">{cat.description}</p>
              </div>
              <button onClick={() => handleDelete(cat._id)} className="text-red-500 hover:underline">Remove</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 4. ORDER MANAGEMENT
export const ManageOrders = () => {
  const [orders, setOrders] = useState([]);

  const loadOrders = () => {
    axios.get("/api/orders")
      .then(res => setOrders(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      await axios.put(`/api/orders/${id}`, { status });
      toast.success("Order status updated!");
      loadOrders();
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  return (
    <div className="bg-white dark:bg-[#FFEBF0] rounded-2xl border border-neutral-100 dark:border-pink-200 overflow-x-auto p-6 space-y-4">
      <h3 className="text-xs font-bold uppercase dark:text-neutral-800">Manage Orders</h3>
      <table className="w-full text-xs text-left text-neutral-800 dark:text-neutral-800">
        <thead className="bg-[#FFF8FA] dark:bg-pink-100 uppercase text-neutral-500 font-bold border-b border-neutral-100 dark:border-pink-200">
          <tr>
            <th className="p-4">Order ID</th>
            <th className="p-4">Customer</th>
            <th className="p-4">Total Amount</th>
            <th className="p-4">Paid Status</th>
            <th className="p-4">Delivery Status</th>
            <th className="p-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(ord => (
            <tr key={ord._id} className="border-b border-neutral-100 dark:border-pink-200">
              <td className="p-4 font-bold uppercase">#{ord._id.slice(-8)}</td>
              <td className="p-4">{ord.user?.name || "Guest Customer"}</td>
              <td className="p-4">₹{ord.totalPrice}</td>
              <td className="p-4 font-bold">{ord.isPaid ? "✅ Paid" : "❌ Pending"}</td>
              <td className="p-4">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${ord.status === "Delivered" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                  {ord.status}
                </span>
              </td>
              <td className="p-4 text-right flex justify-end gap-2">
                <button onClick={() => handleUpdateStatus(ord._id, "Shipped")} className="text-xs text-[#E91E63] font-bold hover:underline">Mark Shipped</button>
                <button onClick={() => handleUpdateStatus(ord._id, "Delivered")} className="text-xs text-green-600 font-bold hover:underline">Mark Delivered</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// 5. MANAGE USERS PANEL
export const ManageUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("/api/orders/users")
      .then(res => setUsers(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="bg-white dark:bg-[#FFEBF0] p-6 rounded-2xl border border-neutral-100 dark:border-pink-200 space-y-4">
      <h3 className="text-xs font-bold uppercase dark:text-neutral-800">Registered Users</h3>
      <div className="space-y-3">
        {users.map((usr) => (
          <div key={usr._id} className="flex justify-between items-center p-3 bg-[#FFF8FA] rounded-xl text-xs">
            <div>
              <p className="font-bold text-neutral-800">{usr.name}</p>
              <p className="text-[10px] text-neutral-400 font-semibold">{usr.email}</p>
            </div>
            <span className="text-[9px] bg-red-100 text-red-600 font-bold uppercase px-2 py-0.5 rounded-full">{usr.role}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// 6. COUPON CONSOLE
export const ManageCoupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [code, setCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

  const loadCoupons = () => {
    axios.get("/api/orders/coupons")
      .then(res => setCoupons(res.data));
  };

  useEffect(() => {
    loadCoupons();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/orders/coupons", { code, discountPercent, expiryDate });
      toast.success("Coupon generated!");
      setCode("");
      setDiscountPercent("");
      setExpiryDate("");
      loadCoupons();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add coupon");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/orders/coupons/${id}`);
      toast.success("Coupon removed");
      loadCoupons();
    } catch (error) {
      toast.error("Failed to delete coupon");
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Create form */}
      <div className="bg-white dark:bg-[#FFEBF0] p-6 rounded-2xl border border-neutral-100 dark:border-pink-200 space-y-4 h-fit">
        <h3 className="text-xs font-bold uppercase dark:text-neutral-800">Create Coupon</h3>
        <form onSubmit={handleCreate} className="space-y-4">
          <Input label="Coupon Code" value={code} onChange={e => setCode(e.target.value)} placeholder="GLOW20" required />
          <Input label="Discount (%)" type="number" value={discountPercent} onChange={e => setDiscountPercent(e.target.value)} required />
          <Input label="Expiry Date" type="date" value={expiryDate} onChange={e => setExpiryDate(e.target.value)} required />
          <Button type="submit" variant="primary" className="w-full">Create Coupon</Button>
        </form>
      </div>

      {/* List coupons */}
      <div className="md:col-span-2 bg-white dark:bg-[#FFEBF0] p-6 rounded-2xl border border-neutral-100 dark:border-pink-200 space-y-4">
        <h3 className="text-xs font-bold uppercase dark:text-neutral-800">Active Coupons</h3>
        <div className="space-y-3">
          {coupons.map((c) => (
            <div key={c._id} className="flex justify-between items-center p-3.5 bg-[#FFF8FA] rounded-xl text-xs">
              <div>
                <p className="font-bold text-neutral-800">{c.code} ({c.discountPercent}% Off)</p>
                <p className="text-[10px] text-neutral-450 font-semibold">Expires: {new Date(c.expiryDate).toLocaleDateString()}</p>
              </div>
              <button onClick={() => handleDelete(c._id)} className="text-red-500 hover:underline">Remove</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 7. MANAGE REVIEWS
export const ManageReviews = () => {
  const [reviews, setReviews] = useState([]);

  const loadReviews = () => {
    axios.get("/api/orders/reviews")
      .then(res => setReviews(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/orders/reviews/${id}`);
      toast.success("Review deleted successfully");
      loadReviews();
    } catch (error) {
      toast.error("Failed to delete review");
    }
  };

  return (
    <div className="bg-white dark:bg-[#FFEBF0] p-6 rounded-2xl border border-neutral-100 dark:border-pink-200 space-y-4">
      <h3 className="text-xs font-bold uppercase dark:text-neutral-800">Manage Reviews</h3>
      <div className="space-y-3">
        {reviews.map((rev) => (
          <div key={rev._id} className="flex justify-between items-start p-4 bg-[#FFF8FA] rounded-xl text-xs gap-4">
            <div>
              <p className="font-bold text-neutral-800">{rev.userName} <span className="text-yellow-500 ml-1">★ {rev.rating}</span></p>
              <p className="text-[10px] text-neutral-450 mt-1">{rev.comment}</p>
              <p className="text-[9px] text-neutral-400 mt-0.5">Product: {rev.product?.name || "Unknown Product"}</p>
            </div>
            <button onClick={() => handleDelete(rev._id)} className="text-red-500 hover:underline font-semibold text-xs">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};
