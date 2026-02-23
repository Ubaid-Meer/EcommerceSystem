import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { toast } from "react-toastify";
export default function Register() {
  const [form, setform] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading,setLoading]=useState(false )
  const navigate = useNavigate();

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true)
      await API.post("/auth/register", form);
      toast.success("Register Successfully");
      navigate("/login");
    } catch (error) {
      // console.error(error);
    }finally{
      setLoading(false)
    }
  };
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 px-2">
      <div className="bg-white w-full max-w-xs p-6 border border-black rounded-2xl shadow-md ">
        <h2 className="text-center font-bold text-3xl mb-4 text-gray-600">
          Registration
        </h2>

        <form action="" onSubmit={handleSubmit} className="space-y-4">
          <label
            htmlFor=""
            className="block text-sm font-medium text-gray-950 mb-1"
          >
            Name
          </label>

          <input
            type="text"
            name="name"
            placeholder="User Name"
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700 transtion"
          />
          <label
            htmlFor=""
            className="block text-sm font-medium text-gray-950 mb-1"
          >
            Email
          </label>

          <input
            type="email"
            name="email"
            placeholder="User Correct Email"
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700 transtion"
          />
          <label
            htmlFor=""
            className="block text-sm font-medium text-gray-950 mb-1"
          >
            Password
          </label>

          <input
            type="password"
            name="password"
            placeholder="Enter Strong Password"
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700 transtion "
          />
          <p className='text-sm text-center text-gray-700 mt-6'>
          Already  Have Account?{" "}
          <a href="/login" className='text-blue-600 hover:underline'>Login</a>

        </p>
          <button type="submit"  disabled={loading}
          className="w-full bg-green-500 hover:bg-green-600  text-white  py-2 rounded-lg font-medium  transition duration-200 disabled:opacity-60">
           {loading?'Creating....':'Register'}
           </button>
        </form>
      </div>
    </div>
  );
}
