import React, { useContext, useEffect } from 'react'
import axios from "axios";
import { MyStore } from '../context/MyContext';
import ProductCard from '../components/ProductCard';
const Home = () => {

    let {productsData, setProductsData} = useContext(MyStore);

  let getProductsData = async() => {
  try {
      let res = await  axios.get('https://fakestoreapi.com/products')
      setProductsData(res.data)
    } catch (error) {
      console.log("catch the error", error)
    }
  }
  useEffect(() => {
    getProductsData();
  } , [])
  return (
    <div className='  justify-center align-center grid grid-cols-4 gap-5'>
        {
          productsData.map((val) => {
            return <ProductCard key={val.id} product={val}/>;
          })
        }
    </div>
  )
}

export default Home