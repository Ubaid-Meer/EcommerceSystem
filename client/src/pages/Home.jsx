import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import API from "../api/axios";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState({
    keyword: "",
    category: "",
    minPrice: "",
    maxPrice: "",
  });

  const fetchProducts = async () => {
    const cleanFilter=Object.fromEntries(
      Object.entries(filter).filter(([_,v])=>v!=='')
    )
    const query = new URLSearchParams(cleanFilter).toString();

    const res = await API.get(`/products?${query}`);
    setProducts(res.data);
  };
  useEffect(() => {
    fetchProducts();
  }, []);
  const handleChange = (e) => {
    setFilter({ ...filter, [e.target.name]: e.target.value });
  };
  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts();
  };
  return (
   <div className="min-h-screen bg-gray-100 py-10 px-4">
  <div className="max-w-7xl mx-auto">

    {/* Filter Section */}
    <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
      <form
        onSubmit={handleSearch}
        className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end"
      >
        {/* Search */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-600 mb-1">
            Search
          </label>
          <input
            type="text"
            name="keyword"
            placeholder="Search products..."
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Category */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-600 mb-1">
            Category
          </label>
          <select
            name="category"
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            <option value="">All Category</option>
            <option value="electronics">Electronics</option>
            <option value="clothing">Clothing</option>
            <option value="dictionary">Dictionary</option>
          </select>
        </div>

        {/* Min Price */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-600 mb-1">
            Min Price
          </label>
          <input
            type="number"
            name="minPrice"
            placeholder="0"
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Max Price */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-600 mb-1">
            Max Price
          </label>
          <input
            type="number"
            name="maxPrice"
            placeholder="10000"
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Button */}
        <div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition duration-200"
          >
            Apply Filters
          </button>
        </div>
      </form>
    </div>

    {/* Products Section */}
    <h2 className="font-bold mb-8 text-gray-800 text-3xl">
      Our Products
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>

  </div>
</div>
  )
}