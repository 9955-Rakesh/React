import React from 'react'
import ProductDetail from '../pages/ProductDetail'
// import {Route, Routes} from "react-router";


const AppRoute = () => {
  return (
    <div>
        <Routes>
      <Route path='/' element={<Home/>}/>
      <Route  path='/about' element={<About />}/>
      <Route path='/products' element={<Products />} />
      <Route path='/ProductDetail/:id' element={<ProductDetail/>} />
     </Routes>
    </div>
  )
}
 
export default AppRoute