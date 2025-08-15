import React from 'react'
import Footercom from './Footercom'

function Orderdone() {
  return (
  <div>
    <div className="flex flex-col items-center justify-center text-center p-8 bg-green-50 rounded-lg shadow-md max-w-md mx-auto">
  <img
    src="/images/orderplaced.jpg"
    alt="Order Confirmed"
    className="w-24 h-24 mb-4"
  />
  <h1 className="text-3xl font-bold text-green-700 mb-2">ORDER CONFIRMED</h1>
  <h3 className="text-lg text-gray-700">Your food will arrive soon...</h3>
</div>
<Footercom/>
  </div>

  )
}

export default Orderdone