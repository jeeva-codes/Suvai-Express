import React, { useState } from 'react'
import { useContext } from 'react';
import { Foodcontext } from '../Context';

function Signup() {
const [name, setName] = useState('');
  const { setIsLogin } = useContext(Foodcontext);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim()) {
      // Save username to sessionStorage
      sessionStorage.setItem('username', name);
      setIsLogin(true);
    } else {
      alert('Please enter your name');
    }
  };
  return (
     <form 
  onSubmit={handleSubmit} 
  className="w-full max-w-sm mx-auto bg-white p-6 rounded-lg shadow-md space-y-4"
>
  <h2 className="text-2xl font-semibold text-center text-gray-800">Quick Signup</h2>

  <label className="block">
    <span className="text-gray-700 font-medium">Full Name:</span>
    <input
      type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
      required
      className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    />
  </label>

  <button
    type="submit"
    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition duration-200"
  >
    Signup
  </button>
</form>

  )
}

export default Signup