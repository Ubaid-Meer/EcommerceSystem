import React, { useEffect, useState} from "react";
import API from "../api/axios";
import { toast } from "react-toastify";
export default function AdminOrder() {
  const [orders, setOrders] = useState([]);
  
  useEffect(() => {
    const fetchOrder = async () => {
      const res = await API.get("/orders");
      setOrders(res.data);
    };
    fetchOrder();
  }, []);

  const updateOrderStatus = async (id, status) => {
    await API.put(`/orders/${id}`, { status });
    toast.success("Status Updated");
    setOrders((prev) =>
      prev.map((order) => (order._id === id ? { ...order, status } : order)),
    );
  };
 return (
  <div className="min-h-screen bg-gray-100 p-6">
    <div className="max-w-7xl mx-auto">

      <h2 className="text-3xl font-bold text-gray-800 mb-8">
        Order Management
      </h2>

      {orders.length === 0 ? (
        <div className="bg-white p-8 rounded-2xl shadow text-center">
          <p className="text-gray-500">No orders found.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-2xl shadow-md p-6"
            >
              {/* Top Section */}
              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 border-b pb-4">

                <div>
                  <p className="text-sm text-gray-500">
                    Order ID: {order._id}
                  </p>
                  <p className="font-semibold text-gray-800">
                    {order.userId?.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {order.userId?.email}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-lg font-bold text-blue-600">
                    Rs {order.total}
                  </p>

                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      order.status === "delivered"
                        ? "bg-green-100 text-green-700"
                        : order.status === "shipped"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 flex gap-3">

                {order.status !== "shipped" && (
                  <button
                    onClick={() =>
                      updateOrderStatus(order._id, "shipped")
                    }
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition"
                  >
                    Mark as Shipped
                  </button>
                )}

                {order.status !== "delivered" && (
                  <button
                    onClick={() =>
                      updateOrderStatus(order._id, "delivered")
                    }
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition"
                  >
                    Mark as Delivered
                  </button>
                )}

              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  </div>
);
}
