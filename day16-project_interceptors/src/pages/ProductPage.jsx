import React, { useEffect, useState } from 'react'
import ProductsCard from '../components/ProductsCard'
import { axiosInstance } from '../config/axiosinstance'

const ProductPage = () => {

    const [productsData, setProductsData] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    let getProductsData = async() => {
      try {

        let res = await axiosInstance.get('/products')
        console.log(res);
        setProductsData(res.data);
        setIsLoading(false);
        
      } catch (error) {
          console.log("error is in productsdata",error)
      }
    }

    useEffect(() => {
      getProductsData();
    } ,[])

    if(isLoading) return <h1 className='text-3xl'>Products Loading...</h1>

  return (
    <div className='grid grid-cols-4 gap-5'>
       {
        productsData.map((val) => 
        <ProductsCard key={val.id} product={val}/>
        )
       }
    </div>
  )
}

export default ProductPage