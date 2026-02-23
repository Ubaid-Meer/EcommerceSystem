import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/authContext";
import API from "../api/axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const {user}=useContext(AuthContext)
  const [loading ,setLoading]=useState(false)
  const navigate=useNavigate()
  const handleDelete=async(id)=>{
    if(!window.confirm('Are You Sure')) return;
    try {
      setLoading(true)
        await API.delete(`/products/${id}`);
        window.location.reload();

    } catch (error) {
      // console.error(error)
    }finally{
      setLoading(false)
    }
  }
  return (
  <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl duration-300 group">
    
    {/* Image */}
    <div className="overflow-hidden">
      <img
        src={`http://localhost:5000${product.image}`}
        alt={product.name}
        className="w-full h-52 object-cover group-hover:scale-105 transition duration-300"
      />
    </div>

    <div className="p-5 space-y-4">

      {/* Product Name */}
      <h3 className="text-lg font-semibold text-gray-800 truncate">
        {product.name}
      </h3>

      {/* Description */}
      <p className="text-sm text-gray-500 line-clamp-2">
        {product.description}
      </p>

      {/* Price + Stock */}
      <div className="flex justify-between items-center">
        <p className="text-xl font-bold text-blue-600">
          Rs {product.price}
        </p>

        <p className={`text-sm font-medium ${
          product.stock > 0 ? "text-green-600" : "text-red-600"
        }`}>
          {product.stock > 0 ? `Stock: ${product.stock}` : "Out of Stock"}
        </p>
      </div>

      {/* Add to Cart */}
      {product.stock > 0 && (
        <button
          onClick={() => addToCart(product)}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-medium transition disabled:opacity-60"
        >
          {loading ? "Adding..." : "Add To Cart"}
        </button>
      )}

      {/* Admin Buttons */}
      {user?.role === "admin" && (
        <div className="flex gap-2 pt-2">
          <button
            onClick={() => navigate(`/edit/${product._id}`)}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg text-xs font-semibold transition"
          >
            Edit
          </button>

          <button
            onClick={() => handleDelete(product._id)}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg text-xs font-semibold transition"
          >
            Delete
          </button>
        </div>
      )}

    </div>
  </div>
);
}
