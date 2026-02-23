import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/authContext";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import API from "../api/axios";
export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);

  const [pendingCount, setPendingCount] = useState(0);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const fetchPending = async () => {
      if (user?.role === "admin") {
        const res = await API.get("/admin/pending-count");
        console.log(res.data)
        setPendingCount(res.data.count || 0);
      }
    };
    fetchPending();
  }, [user]);
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md sticky top-0 z-50 ">
      <div className="max-w-7xl mx-auto flex  items-center justify-between ">
      
      <Link to={"/"} className="text-2xl font-bold  items-center hover:text-gray-300 transition">MeerStore.com</Link>
      <div className="flex items-center gap-6">

      <Link to={"/"} className="relative hover:text-gray-300 transition">Home</Link>
      <Link to={"/cart" } className="relative hover:text-gray-300 transition"   >Cart {totalItems >0 &&(
        <span className="absolute -top-2 -right-3 bg-red-500 text-xs font-bold px-2 py-0.5 rounded-full ">{totalItems}
        </span>
      )}</Link>

      {user ? (
        <>
          <Link to={"/my-orders"} className="hover:text-gray-300 transition">Orders History</Link>
          <span className="text-sm text-gray-300`">{user.name}</span>
          <button onClick={logout} className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-sm font-semibold transition">Logout</button>
        </>
      ) : (
        <>
          <Link to={"/login"} className="hover:text-gray-300 transition">Login</Link>
          <Link to={"/register"}  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md transition">Register</Link>
        </>
      )}
      {user && user.role === "admin" && (
        <>
          <Link to={"/add-product"} className="hover:text-gray-300 transition">Add Product</Link>
          <Link to="/admin-orders" className="relative hover:text-gray-300 transition">
            Manage Orders
            {pendingCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-yellow-500 text-black text-xs font-bold px-2 py-0.5 rounded-full">
                {pendingCount}
              </span>
            )}
          </Link>
          <Link to={"/admin/stats"} className="hover:text-gray-300 transition">Order Stats</Link>
        </>
      )}
      </div>
            </div>
    </nav>
  );
}
