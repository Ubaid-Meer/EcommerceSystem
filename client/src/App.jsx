import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes,Route } from 'react-router-dom'
import {ToastContainer} from 'react-toastify'
import "react-toastify/dist/ReactToastify.css";
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Cart from './pages/Cart'
import Navbar from './components/Navbar'
import ProductDetails from './pages/ProductDetails'
import AddProduct from './pages/AddProduct'
import ProtectedRoute from './components/ProtectedRoute'
import MyOders from './pages/MyOders'
import AdminOrder from './pages/AdminOrder'
import AdminDashboard from './pages/AdminDashboard'
import EditProduct from './pages/EditProduct'

function App() {

  return (
    <div >
     <Navbar/>

      <ToastContainer  position='top-right' autoClose={1000}/>
     <Routes>
      <Route  path='/' element={<Home/>}/>
      <Route  path='/product/:id' element={<ProductDetails/>}/>
      <Route  path='/login' element={<Login/>}/>
      <Route  path='/register' element={<Register/>}/>
      
      <Route  path='/cart' element={<Cart/>}/>
      <Route path="/add-product" element={
        <ProtectedRoute adminOnly={true}>
          <AddProduct/>

        </ProtectedRoute>
      
      }/>
      <Route path='/my-orders' element={
        <ProtectedRoute>
          <MyOders/>
        </ProtectedRoute>
      
      }/>
      <Route path='/admin-orders' element={
        <ProtectedRoute adminOnly={true}>
          <AdminOrder/>
        </ProtectedRoute>
      
      }/>
      <Route path='/admin/stats' element={
        <ProtectedRoute adminOnly={true}>
          <AdminDashboard/>
        </ProtectedRoute>
      
      }/>
      <Route path='/edit/:id' element={<EditProduct/>}/>
     </Routes>
    </div>
  )
}

export default App
