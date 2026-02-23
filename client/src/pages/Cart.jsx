import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Cart() {
  const { cart, addToCart, decreaseQuantity, removeFromCart, clearCart } =
    useContext(CartContext);

  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = async () => {
    try {
      const res = await API.post("/orders", {
       products:cart.map(item=>({
        productId:item._id,
        quantity:item.quantity

       })),
        total,
      });

      toast.success("Order placed successfully!");
      clearCart(); // empty cart after order
      navigate("/my-orders"); // redirect to order history
    } catch (error) {
      console.error(error);
      toast.error("Failed to place order");
    }
  };

  // if (cart.length === 0) return <p>Your cart is empty</p>;

    return (
  <div className="min-h-screen bg-gray-100 py-10 px-4">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

      {/* Cart Items */}
      <div className="lg:col-span-2 space-y-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Shopping Cart
        </h2>

        {cart.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl shadow  flex justify-center items-center text-center">
            <p className="text-gray-700 font-bold text-lg ml-40 p-40 ">Your cart is empty</p>
          </div>
        ) : (
          cart.map((item) => (
            <div
              key={item._id}
              className="bg-white p-5 rounded-2xl shadow-md flex flex-col sm:flex-row gap-6 items-center"
            >
              {/* Image */}
              <img
                src={`http://localhost:5000${item.image}`}
                alt={item.name}
                className="w-40 h-32 object-cover rounded-lg"
              />

              {/* Info */}
              <div className="flex-1 w-full">
                <h3 className="text-lg font-semibold text-gray-800">
                  {item.name}
                </h3>

                <p className="text-blue-600 font-bold mt-1">
                  Rs {item.price}
                </p>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3 mt-4">
                  <button
                    onClick={() => decreaseQuantity(item)}
                    className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-lg text-lg"
                  >
                    -
                  </button>

                  <span className="font-medium text-gray-700">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => addToCart(item)}
                    className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-lg text-lg"
                  >
                    +
                  </button>

                  <button
                    onClick={() => removeFromCart(item)}
                    className="ml-auto text-red-500 hover:text-red-700 text-sm font-medium"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Order Summary */}
      {cart.length > 0 && (
        <div className="bg-white p-6 rounded-2xl shadow-md h-fit">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Order Summary
          </h3>

          <div className="flex justify-between mb-2 text-gray-600">
            <span>Subtotal</span>
            <span>Rs {total}</span>
          </div>

          <div className="flex justify-between mb-4 text-gray-600">
            <span>Shipping</span>
            <span className="text-green-600">Free</span>
          </div>

          <div className="flex justify-between border-t pt-4 text-lg font-bold text-gray-800">
            <span>Total</span>
            <span>Rs {total}</span>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition duration-200"
          >
            Place Order
          </button>

          <button
            onClick={clearCart}
            className="w-full mt-3 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white py-2 rounded-xl text-sm transition"
          >
            Clear Cart
          </button>
        </div>
      )}

    </div>
  </div>
);
};