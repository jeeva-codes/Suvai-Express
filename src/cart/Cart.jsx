import React from 'react'
import { useContext } from 'react'
import { Foodcontext } from '../Context'
import { Link } from 'react-router-dom'




function Cart({cart}) {
const {state,dispatch}=useContext(Foodcontext)
  return (
//  <div>
//       <div  >
//   <Link to={`/productview/${cart.id}`}>
//   <img 
//     src={cart.image} 
//     alt="😢" 
//     className="w-32 h-24 object-cover border rounded-md mx-auto"
//   />
//   <h1 >{cart.title}</h1>
//   <p >Price : ₹{cart.price}</p>
//   <p>Rating : {cart.rating}</p>
// </Link>
//   <div>
//      <button  onClick={()=>dispatch({type:'REMOVE_CART',payload:cart.id})}>
//       remove from cart
//     </button>
//   </div>
// </div>
// </div> 


<div className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 p-2">
  <div className="bg-white rounded-2xl shadow-md overflow-hidden p-4 flex flex-col items-center gap-2 hover:shadow-lg transition-shadow duration-300">
    
    <Link to={`/productview/${cart.id}`} className="w-full text-center">
      <img 
        src={cart.image} 
        alt={cart.title} 
        className="w-32 h-24 object-cover border rounded-md mx-auto mb-2"
      />
      <h1 className="text-lg font-semibold text-gray-800 mb-1">{cart.title}</h1>
      <p className="text-gray-700 font-bold">Price: ₹{cart.price}</p>
      <p className="text-yellow-500 font-semibold">Rating: {cart.rating} ★</p>
    </Link>

    <button
      onClick={() => dispatch({ type: 'REMOVE_CART', payload: cart.id })}
      className="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition-colors duration-300 mt-2"
    >
      Remove from Cart
    </button>
  </div>
</div>


  )
}

export default Cart