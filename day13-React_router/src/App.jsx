import React, { useState } from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import { NavLink, Route, Routes } from 'react-router'
import NestedHome from './pages/NestedHome'

const App = () => {

  const [toggle, setToggle] = useState("home")

  return (
    <div className='h-screen text-xl p-4 '>
      
      <nav className='flex items-center justify-between mb-4'>
        <h1>Logo</h1>
        <div  className='flex items-center justify-between gap-10'>
        {/* <p onClick={() => setToggle("home")}>Home</p>
        <p onClick={() => setToggle("about")}>About</p>
        <p onClick={() => setToggle("contact")}>Contact</p> */}
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/about"}>About</NavLink>
        <NavLink to={"/contact"}>Contact</NavLink>
        </div>
        <button>Login</button>
      </nav>
    
     <div>
       {/* {toggle === "home" && <Home/>}
       {toggle === "about" && <About/>}
       {toggle === "contact" && <Contact/>} */}

       <Routes>
        <Route  path='/' element={<Home />}>
        <Route path='homies' element={<NestedHome/>}/>
        </Route>
          <Route  path='/about' element={<About />}/>
            <Route  path='/contact' element={<Contact />}/>
       </Routes>
     </div>
   
    </div>
  )
}

export default App