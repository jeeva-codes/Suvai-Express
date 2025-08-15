import React from 'react'
import { createContext } from 'react'
import Home from './home/Home'
import Cardview from './components/Cardview'
import { useReducer } from 'react'
import Cartparent from './cart/Cartparent'
import Navbar from './navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import About from './about/About'
import Signup from './components/Signup'
import { useState } from 'react'
import Orderdone from './components/Orderdone'
import { useEffect } from 'react'




export const Foodcontext=createContext()
function reduce(state,action){
    switch (action.type) {
        case 'ADD_CART':if(state.some((pro)=>pro.id===action.payload.id)){
            return state
        }else return [...state,action.payload]
        case 'REMOVE_CART':return state.filter((pro)=> pro.id!==action.payload)
        default:return state
            break;
    }
}

function Context() {
     const [isLogin,setIsLogin]=useState(false)
     useEffect(()=>{
   const username = sessionStorage.getItem('username');
   if(username){
    setIsLogin(true)
   }else setIsLogin(false)
   console.log(username)
     },[])
     const [state,dispatch]=useReducer(reduce,[])
  return (
    <Foodcontext.Provider value={{state,dispatch,isLogin,setIsLogin}}>
        <Navbar/>
        <Routes>
         <Route path='/' element={ <Home />}/>
         <Route path='/cart' element={<Cartparent/>}/>
         <Route path='/productview/:id' element={<Cardview/>}/>
         <Route path='/about' element={<About/>}/>
         <Route path='/signup' element={<Signup/>}/>
         <Route path='/orderdone' element={<Orderdone/>}/>
        </Routes>
    </Foodcontext.Provider>
  )
}

export default Context