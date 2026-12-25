import React, { useContext } from 'react'
import CartItems from '../components/CartItems'
import { MyStore } from '../context/Mycontext'

const CartScreen = () => {

    let {productitems} = useContext(MyStore) 

  return (
    <div className='h-[95%] gap-4 text-6xl grid grid-cols-3'>
       {
        productitems.map((elem) => {
            return <CartItems key={elem.id}  product={elem} />
        })
       }
    </div>
  )
}

export default CartScreen