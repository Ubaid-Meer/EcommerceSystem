import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import API from "../api/axios";

export default function AdminDashboard() {
  const [stats, setState] = useState(null);

  useEffect(() => {
    const fetchState = async () => {
      const res = await API.get("/admin/stats");
      setState(res.data);
    };
    fetchState();
  }, []);
  if (!stats) return <p>Loading...</p>;

  return (
  <div className="min-h-screen bg-gray-100 p-6">
    <div className="max-w-7xl mx-auto">

      <h1 className="text-3xl font-bold text-gray-800 mb-10">
        Admin Dashboard
      </h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {/* Total Users */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300">
          <h3 className="text-gray-500 text-sm font-medium">
            Total Users
          </h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            {stats.totalUsers}
          </p>
        </div>

        {/* Total Orders */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300">
          <h3 className="text-gray-600 text-sm font-bold">
            Total Orders
          </h3>
          <p className="text-3xl font-bold text-purple-600 mt-2">
            {stats.totalOrders}
          </p>
        </div>

        {/* Pending Orders */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300">
          <h3 className="text-gray-500 text-sm font-medium">
            Pending Orders
          </h3>
          <p className="text-3xl font-bold text-yellow-500 mt-2">
            {stats.pendingOrder}
          </p>
        </div>

        {/* Shipped Orders */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300">
          <h3 className="text-gray-500 text-sm font-medium">
            Shipped Orders
          </h3>
          <p className="text-3xl font-bold text-indigo-600 mt-2">
            {stats.shippedOrder}
          </p>
        </div>

        {/* Delivered Orders */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300">
          <h3 className="text-gray-500 text-sm font-medium">
            Delivered Orders
          </h3>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {stats.deliveredOrder}
          </p>
        </div>

        {/* Revenue */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300">
          <h3 className="text-gray-500 text-sm font-medium">
            Total Revenue
          </h3>
          <p className="text-3xl font-bold text-red-500 mt-2">
            Rs {stats.totalRevenue}
          </p>
        </div>

      </div>
    </div>
  </div>
);
}
