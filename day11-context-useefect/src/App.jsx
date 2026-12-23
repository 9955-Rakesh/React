import React, { useContext, useEffect, useState } from 'react'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import { ContextProvider, MyStore } from './context/MyContext'

const App = () => {
const [count, setCount] = useState(0)
const [toggle, setToggle] = useState(false)
useEffect(() =>{
  console.log("app rendring");
  console.log("hey")

  return () => {
    console.log("ye jab real dom tree se jata hai atbb kam ata hai")
    // overall 
  }
} , [toggle])
  
  return (
    <div>
     <button onClick={() => setCount(count + 1)}>Increament</button>

     <button onClick={() => setToggle(prev => !prev)}>toggle change</button>
     {/* <ContextProvider>
       <Home />
       <About />
     </ContextProvider> */}
      
      <Contact />
    </div>
  )
}

export default App