import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/productSlice.js";
import { ProductCard, Loader } from "../components/UIComponents.jsx";
import axios from "axios";

export const Shop = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, loading, page, pages } = useSelector((state) => state.products);

  const [categories, setCategories] = useState([]);
  
  // Local Filter States
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "");
  const [selectedSkinType, setSelectedSkinType] = useState(searchParams.get("skinType") || "");
  const [sort, setSort] = useState(searchParams.get("sort") || "Newest");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [searchVal, setSearchVal] = useState(searchParams.get("search") || "");

  useEffect(() => {
    // Fetch categories list
    axios.get("/api/products/categories")
      .then(res => setCategories(res.data))
      .catch(err => console.log(err));
  }, []);

  useEffect(() => {
    const filters = {
      category: selectedCategory,
      skinType: selectedSkinType,
      sort,
      minPrice,
      maxPrice,
      search: searchVal,
      page: searchParams.get("page") || 1
    };
    dispatch(fetchProducts(filters));
  }, [dispatch, selectedCategory, selectedSkinType, sort, minPrice, maxPrice, searchVal, searchParams]);

  const handleClearFilters = () => {
    setSelectedCategory("");
    setSelectedSkinType("");
    setSort("Newest");
    setMinPrice("");
    setMaxPrice("");
    setSearchVal("");
    setSearchParams({});
  };

  const handlePageChange = (newPage) => {
    const updated = new URLSearchParams(searchParams);
    updated.set("page", newPage);
    setSearchParams(updated);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pb-12">
      {/* Filters Sidebar */}
      <aside className="bg-white p-6 rounded-2xl border border-primary/10 h-fit space-y-6">
        <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
          <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wider">Filters</h3>
          <button onClick={handleClearFilters} className="text-xs font-semibold text-primary hover:underline">Reset All</button>
        </div>

        {/* Category Filter */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-neutral-500 tracking-wide uppercase">Category</label>
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full bg-[#FFEBF0] border border-neutral-200 text-xs px-3 py-2.5 rounded-xl outline-none"
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat._id} value={cat.name}>{cat.name}</option>
            ))}
          </select>
        </div>

        {/* Skin Type Filter */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-neutral-500 tracking-wide uppercase">Skin Type</label>
          <select 
            value={selectedSkinType} 
            onChange={(e) => setSelectedSkinType(e.target.value)}
            className="w-full bg-[#FFEBF0] border border-neutral-200 text-xs px-3 py-2.5 rounded-xl outline-none"
          >
            <option value="">All Skin Types</option>
            <option value="Dry">Dry Skin</option>
            <option value="Oily">Oily Skin</option>
            <option value="Sensitive">Sensitive Skin</option>
            <option value="Combination">Combination Skin</option>
            <option value="All Skin Types">All Types</option>
          </select>
        </div>

        {/* Price Range Filter */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-neutral-500 tracking-wide uppercase block">Price Range (₹)</label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="w-full bg-[#FFEBF0] border border-neutral-200 text-xs px-3 py-2 rounded-xl outline-none placeholder:text-black placeholder:opacity-85"
            />
            <input
              type="number"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full bg-[#FFEBF0] border border-neutral-200 text-xs px-3 py-2 rounded-xl outline-none placeholder:text-black placeholder:opacity-85"
            />
          </div>
        </div>

        {/* Sorting option */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-neutral-500 tracking-wide uppercase">Sort By</label>
          <select 
            value={sort} 
            onChange={(e) => setSort(e.target.value)}
            className="w-full bg-[#FFEBF0] border border-neutral-200 text-xs px-3 py-2.5 rounded-xl outline-none"
          >
            <option value="Newest">Newest Arrivals</option>
            <option value="Popularity">Best Sellers</option>
            <option value="Price Low to High">Price: Low to High</option>
            <option value="Price High to Low">Price: High to Low</option>
          </select>
        </div>
      </aside>

      {/* Products Grid */}
      <main className="col-span-3 space-y-6">
        {/* Search header status */}
        {(searchVal || selectedCategory || selectedSkinType) && (
          <div className="bg-primary/10 p-4 rounded-xl border border-primary/10 text-xs text-primary-hover font-semibold flex items-center justify-between">
            <span>Showing results for search filter values</span>
            <button onClick={handleClearFilters} className="underline">Clear filters</button>
          </div>
        )}

        {loading ? (
          <Loader />
        ) : (
          <>
            {products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {products.map((prod) => (
                  <ProductCard key={prod._id} product={prod} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-2xl border border-neutral-100">
                <span className="text-4xl block mb-2">🌸</span>
                <h3 className="text-sm font-semibold">No products found</h3>
                <p className="text-xs text-neutral-400 mt-1">Try updating your filters or search keywords.</p>
              </div>
            )}

            {/* Pagination Controls */}
            {pages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-6">
                {[...Array(pages)].map((_, i) => {
                  const idx = i + 1;
                  return (
                    <button
                      key={idx}
                      onClick={() => handlePageChange(idx)}
                      className={`w-9 h-9 rounded-full text-xs font-bold transition-all ${
                        idx === Number(page) 
                          ? "bg-gold-rose text-white shadow-md" 
                          : "bg-white text-neutral-700 border border-neutral-200 hover:bg-[#FFF8FA]"
                      }`}
                    >
                      {idx}
                    </button>
                  );
                })}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default Shop;
