import React, { useEffect, useState } from 'react'
import API from '../api/axios'

export default function MyOders() {
    const [orders,setOrders]=useState([])

    useEffect(()=>{
        const fetchOrder=async()=>{
            const res=await API.get('/orders/my-orders');
            setOrders(res.data)
        }
        fetchOrder()

    },[])

  return (

  <div className="min-h-screen bg-gray-100 py-10 px-4">
    <div className="max-w-6xl mx-auto">

      <h2 className="text-3xl font-bold text-gray-800 mb-8">
        My Order History
      </h2>

      {orders.length === 0 ? (
        <div className="bg-white p-8 rounded-2xl shadow text-center">
          <p className="text-gray-500 text-lg">
            You haven't placed any orders yet.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-2xl shadow-md p-6"
            >
              {/* Order Header */}
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b pb-4 mb-6">
                <div>
                  <p className="text-sm text-gray-500">
                    Order ID: {order._id}
                  </p>
                  {/* <span className='text-gray-700'>{order.name}</span> */}
                </div>

                <div className="mt-3 sm:mt-0">
                  <span
                    className={`px-3 py-1 text-xs font-bold rounded-full ${
                      order.status === "delivered"
                        ? "bg-green-800 text-white"
                        : order.status === "pending"
                        ? "bg-yellow-600 text-black"
                        : "bg-black text-white font-bold"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>

              {/* Products */}
              <div className="space-y-5">
                {order.products.map((item) => (
                  <div
                    key={item._id}
                    className="flex flex-col sm:flex-row items-center gap-5"
                  >
                    <img
                      src={`http://localhost:5000${item.productId?.image}`}
                      alt={item.productId?.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />

                    <div className="flex-1 w-full">
                      <h4 className="text-lg font-semibold text-gray-800">
                        {item.productId?.name}
                      </h4>

                      <p className="text-gray-500 text-sm">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="border-t mt-6 pt-4 flex justify-between items-center">
                <p className="text-gray-700 font-semibold">
                  Total:
                </p>
                <p className="text-lg font-bold text-blue-600">
                  Rs {order.total}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  </div>
);
}