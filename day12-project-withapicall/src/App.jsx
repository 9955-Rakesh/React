import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import Navbar from './components/Navbar';
import ProductsCard from './components/ProductsCard';
import CartScreen from './pages/CartScreen';
import { MyStore } from './context/Mycontext';

const App = () => {

  let {toggle,productitems} = useContext(MyStore)

  const [productsdata, setProductsdata] = useState([])

  const getProductsData = async() => {
    try {
      let res = await axios.get('https://fakestoreapi.com/products')
     setProductsdata(res.data)
    } catch (error) {
      console.log("error api ka ", error)
    }
  };

useEffect(() => {
    getProductsData(); 
} , [])


  return (
    <div className='h-screen p-2 flex flex-col gap-4'>
      <Navbar  />

    {toggle ? <div>
        <CartScreen />
      </div>:<div className=' grid grid-cols-4 gap-6'>
        {
          productsdata.map((elem) => {

            let isInCart = productitems.find((val) => val.id === elem.id )

              return  <ProductsCard  key={elem.id} product={elem} isInCart={isInCart}/>
          })
        }
      </div>
      }

      
      
    </div>
  )
}

export default App