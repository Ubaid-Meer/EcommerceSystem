import React, { useContext, useState } from 'react'
import {AuthContext} from '../context/authContext'
import {useNavigate} from 'react-router-dom'
import API from '../api/axios'
export default function Login() {
  const [form,setform]=useState({
    email:'',
    password:''
  });

  const {login}=useContext(AuthContext)
  const navigate=useNavigate();
  const [loading,setLoading]=useState(false)
  const handleChange=(e)=>{
    setform({...form,[e.target.name]:e.target.value});

  }
  const handleSubmit=async(e)=>{
    e.preventDefault();
    try {
      setLoading(true)
      const res=await API.post('/auth/login',form)
      localStorage.setItem("user", JSON.stringify(res.data));
      
      navigate('/')
    } catch (error) {
      // console.log("Invalid Credential")
      // console.error(error)
    }finally{
      setLoading(false)
    }
  } 
  
  return (
    <div className='min-h-screen flex justify-center items-center px-4 bg-gray-100'>

      <div className='bg-white w-full max-w-xs p-8 border  border-black rounded-2xl shadow-lg' >
        <h2 className='text-3xl text-center font-bold mb-6 text-gray-800 '>Login</h2>

        <form action="" onSubmit={handleSubmit} className='space-y-4'>
          <label htmlFor="" className='block text-sm font-medium  text-gray-950 mb-1'>Email</label>

          <input type="email"
          name='email'
          placeholder='Enter  Valid Email'
          onChange={handleChange}
          className='w-full px-4 py-2 border border-gray-600 rounded-lg  focus:outline-none focus:ring-2 focus:ring-gray-700 transition'

          />
          <label htmlFor="" className='block text-sm font-medium text-gray-950  mb-1'>Password</label>
          <input type="password"
          name='password'
          placeholder='Enter Correct Password'
          onChange={handleChange}
          className=' w-full px-4 py-2  border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700 transition'
          />
        <p className='text-sm text-center text-gray-700 mt-6'>
          Don't Have Account?{" "}
          <a href="/register" className='text-blue-600 hover:underline'>Register</a>

        </p>
          <button type="submit" disabled={loading}
          className='w-full bg-blue-600 hover:bg-blue-700  text-white py-2 rounded-lg font-medium  transition duration-200 opacity-60'
          >
            {loading ? 'Logging In...':'Login'}
            </button>

        </form>
      </div>
    </div>
  )
}
