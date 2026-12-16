import React from 'react'

const Productscard = ({product,del}) => {
  return (
    <div className='p-2  border-2 rounded flex flex-col gap-4'>
        <div className='w-60'>
            <img src={product.image} />
        </div>
        <div>
            <h1 className='font-semibold'>{product.title.substring(0 , 20)}</h1>
            <p className='text-xs'>{product.category}</p>
            <p className='text-green-600'>{product.price}</p>
            <button  onClick={() =>{
                del(product.id)
            }}className='p-2 bg-red-700 rounded'>Delete</button>
        </div>
    </div>
  )
}

export default Productscard