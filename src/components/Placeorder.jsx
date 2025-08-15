import React from 'react'
import { useContext } from 'react';
import { useState } from 'react';
import { Foodcontext } from '../Context';
import { useNavigate } from 'react-router-dom';
import Footercom from './Footercom';



function Placeorder() {
    const {isLogin,setIsLogin}=useContext(Foodcontext)
    const navigate=useNavigate()
      const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    street: '',
    apartment: '',
    city: '',
    state: '',
    zip: '',
    country: '',
    deliveryInstructions: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
   if(isLogin==true){
    navigate('/orderdone')
   }else{
    navigate('/signup')
   }
  };
  return (
    <div>
  <form
  onSubmit={handleSubmit}
  className="flex flex-col max-w-lg mx-auto gap-4 p-6 bg-white shadow-md rounded-lg"
>
  <h2 className="text-center text-2xl font-semibold text-gray-800 tracking-wide">
    Shipping Address
  </h2>

  {/* Full Name */}
  <label className="block text-gray-700 font-medium">
    Full Name:
    <input
      type="text"
      name="fullName"
      value={formData.fullName}
      onChange={handleChange}
      required
      className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </label>

  {/* Phone */}
  <label className="block text-gray-700 font-medium">
    Phone Number:
    <input
      type="tel"
      name="phone"
      value={formData.phone}
      onChange={handleChange}
      required
      className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </label>

  {/* Street */}
  <label className="block text-gray-700 font-medium">
    Street Address:
    <input
      type="text"
      name="street"
      value={formData.street}
      onChange={handleChange}
      required
      className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </label>

  {/* Apartment */}
  <label className="block text-gray-700 font-medium">
    Apartment / Unit / Floor:
    <input
      type="text"
      name="apartment"
      value={formData.apartment}
      onChange={handleChange}
      className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </label>

  {/* City */}
  <label className="block text-gray-700 font-medium">
    City:
    <input
      type="text"
      name="city"
      value={formData.city}
      onChange={handleChange}
      required
      className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </label>

  {/* State */}
  <label className="block text-gray-700 font-medium">
    State / Province / Region:
    <input
      type="text"
      name="state"
      value={formData.state}
      onChange={handleChange}
      required
      className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </label>

  {/* ZIP */}
  <label className="block text-gray-700 font-medium">
    ZIP / Postal Code:
    <input
      type="text"
      name="zip"
      value={formData.zip}
      onChange={handleChange}
      required
      className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </label>

  {/* Country */}
  <label className="block text-gray-700 font-medium">
    Country:
    <input
      type="text"
      name="country"
      value={formData.country}
      onChange={handleChange}
      required
      className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </label>

  {/* Delivery Instructions */}
  <label className="block text-gray-700 font-medium">
    Delivery Instructions (optional):
    <textarea
      name="deliveryInstructions"
      value={formData.deliveryInstructions}
      onChange={handleChange}
      rows={3}
      className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
    />
  </label>

  {/* Submit Button */}
  <button
    type="submit"
    className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition duration-200"
  >
    Place Order
  </button>
</form>

    <Footercom/>
    </div>
  )
}

export default Placeorder