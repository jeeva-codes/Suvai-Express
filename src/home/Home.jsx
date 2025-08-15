import React from 'react'
import fooddata from '../fooditems.json'
import Card from '../components/Card'
import Slider from '../components/Slider'
import Footercom from '../components/Footercom'


function Home() {

  return (
    <div>
      <Slider/>
    <div className='mt-10 flex flex-wrap gap-6 w-full p-4 justify-center'>
        {fooddata.map((food)=>{
           return <Card key={food.id} food={food}/>
        })}
    </div>
    <Footercom/>
    </div>
  )
}

export default Home