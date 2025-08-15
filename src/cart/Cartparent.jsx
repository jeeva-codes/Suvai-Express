import React from 'react'
import Cart from './Cart'
import { useContext } from 'react'
import { Foodcontext } from '../Context'
import Footercom from '../components/Footercom'

function Cartparent() {
 const {state,dispatch}=useContext(Foodcontext)
  return (  
    <div>
      {state.length==0?<img src="/images/et-cart1.jpg" alt="" className='w-1/2 m-auto'/>:
      state.map((cartpro)=>{
       return <Cart key={cartpro.id} cart={cartpro} />
    })
      }
      <Footercom/>
    </div>
)
}

export default Cartparent