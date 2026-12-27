import React from 'react'
import Navbar from './components/Navbar'
import {Route, Routes} from "react-router";
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import AppRoute from './routes/AppRoute';
import ProductDetail from './pages/ProductDetail';

const App = () => {
  return (
    <div className='flex flex-col gap-4'>
     <Navbar />
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route  path='/about' element={<About />}/>
      <Route path='/products' element={<Products />} />
       <Route path="/detail/:id" element={<ProductDetail />} />
     </Routes>
    </div>
  )
}

export default App                        