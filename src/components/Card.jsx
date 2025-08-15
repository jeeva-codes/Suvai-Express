import React from 'react'
import { useContext } from 'react'
import { Foodcontext } from '../Context'
import { Link } from 'react-router-dom'
import { FaCartPlus } from 'react-icons/fa6'

function Card({food}) {
  const {state,dispatch}=useContext(Foodcontext)
  return (
    
    <div >
  <Link to={`/productview/${food.id}`}>
  <img 
    src={food.image} 
    alt="😢" 
    className="w-32 h-24 object-cover border rounded-md mx-auto"
  />
  <h1 className='text-lg font-semibold'>{food.title}</h1>
  <div >
  <p className={food.veg ? "text-green-600 font-bold" : "text-red-600 font-bold"}>
    {food.veg ? "Veg" : "Non-Veg"}
  </p>
  </div>
<p>Rating : {food.rating}</p>
 </Link>
  <div >
 <p>Price : ₹ {food.price}</p>
      <FaCartPlus className='hover:text-teal-500' onClick={()=>dispatch({type:'ADD_CART',payload:food})}/>
  </div>
</div>

  )
}

export default Card