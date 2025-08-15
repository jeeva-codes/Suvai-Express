import React, { useState } from 'react'
import { useContext } from 'react'
import { Foodcontext } from '../Context'
import { Link } from 'react-router-dom'
import { LuShoppingCart } from 'react-icons/lu'
import { HiMenu, HiX } from "react-icons/hi";
import { IoLogOutOutline } from 'react-icons/io5'
import { FaUserAltSlash, FaUserCheck } from 'react-icons/fa'


function Navbar() {
const [isOpen, setIsOpen] = useState(false);
function username(){
  const username = sessionStorage.getItem('username');
  return <div className='flex gap-1.5 items-center'><FaUserCheck className="text-lg"/><p>{username}</p></div>
}   
function logoutfn(){
  sessionStorage.clear()
  setIsLogin(false)
}
    const {state,isLogin,setIsLogin}= useContext(Foodcontext)
  return (

    <nav className="bg-blue-300 sticky top-0 shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-around">
        
        {/* Logo */}
        <Link to="/">
          <img
            src="/images/logo.png"
            alt="Logo"
            className="w-30 h-20 object-contain rounded-2xl"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-5 space-x-6">
          <Link to="/about" className="text-white hover:text-gray-200 font-medium ">
            About
          </Link>

          {/* Cart */}
          <Link to="/cart" className="flex items-center text-white hover:text-gray-200 relative">
            <LuShoppingCart size={22} />
            {state.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
                {state.length}
              </span>
            )}
          </Link>

          {/* Auth Buttons */}
          <Link
            to="/signin"
            className="px-4 py-1 border  border-white text-white rounded-lg hover:bg-white hover:text-emerald-600 transition"
          >
            Sign In
          </Link>
          <Link
            to="/signup"
            className="px-4 py-1 bg-white text-emerald-600 rounded-lg hover:bg-gray-200 transition"
          >
            Sign Up
          </Link>
           {isLogin?username():<div className='flex items-center gap-1.5'><FaUserAltSlash className="text-lg" /><p>No account</p></div>}
          <IoLogOutOutline onClick={logoutfn} size={22}/>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none"
          >
            {isOpen ? <HiX size={26} /> : <HiMenu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col items-center gap-1 space-y-4 pb-4">
        {isLogin?username():<div className='flex items-center gap-1.5'><FaUserAltSlash className="text-lg" /><p>No account</p></div>}
          <Link to="/about" className="text-white hover:text-gray-200">
            About
          </Link>
          <Link to="/cart" className="flex items-center text-white hover:text-gray-200 relative">
            <LuShoppingCart size={22} />
            {state.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
                {state.length}
              </span>
            )}
          </Link>
          <Link
            to="/signin"
            className="px-4 py-1 border border-white text-white rounded-lg hover:bg-white hover:text-emerald-600 transition"
          >
            Sign In
          </Link>
          <Link
            to="/signup"
            className="px-4 py-1 bg-white text-emerald-600 rounded-lg hover:bg-gray-200 transition"
          >
            Sign Up
          </Link>
          <button onClick={logoutfn}>Logout</button>
        </div>
      )}
     
    </nav>
  )
}

export default Navbar