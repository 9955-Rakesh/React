import React, { useState } from 'react'
import Navbar from './Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'

const App = () => {

  let [Count,setCount] = useState(0);
  return (
   <div>
    <h1>count :- {Count}</h1>
    <button onClick={()=>{
      setCount(Count + 1);
    }}>increment</button>
   </div>
  )
}

export default App