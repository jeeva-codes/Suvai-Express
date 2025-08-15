import React from 'react'
import { useParams } from 'react-router-dom';
import fooddata from '../fooditems.json'
import { useContext } from 'react';
import { Foodcontext } from '../Context';
import Placeorder from './Placeorder';

export default function Cardview() {
  const {dispatch}=useContext(Foodcontext)
  const { id } = useParams();
  const product = fooddata.find(p => p.id === Number(id));

  if (!product) {
    return <p>Product not found</p>;
  }
  return (
    <>
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
<div className=" max-w-sm bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
  <img 
    src={product.image}
    alt="" 
    className="w-full h-48 object-cover"
  />

  <div className="p-4">
    <h2 className="text-lg font-semibold text-gray-800">{product.title}</h2>
    <p className="text-gray-500 text-sm mt-1">
      Soft steamed rice cakes served with coconut chutney and sambar.
    </p>

    <div className="flex items-center justify-around mt-1">
      <span className="text-green-600 font-bold text-lg">Price :₹ {product.price}</span>
      <span className="  text-xs font-semibold  rounded-full">
        Ratings : {product.rating} ⭐
      </span>
    </div>

    <div className="flex flex-wrap gap-2 mt-2">
      {product.benefits.map((benefit, index) => (
        <span 
          key={index} 
          className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full"
        >
          {benefit}
        </span>
      ))}
    </div>

    <button className="mt-4 w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-4 rounded-lg transition-colors duration-300" onClick={()=>dispatch({type:'ADD_CART',payload:product})}>
      Add to Cart
    </button>
  </div>
</div>
</div>
<Placeorder/>
</>
  )
}
