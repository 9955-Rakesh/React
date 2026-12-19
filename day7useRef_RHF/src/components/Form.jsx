import React, { useRef, useState } from 'react'

const Form = () => {

        const [products, setProducts] = useState({})
        const formRef = useRef({});
        console.log(formRef)

        const handleSumbit = (e) => {
            e.preventDeafult()

            let obj = {
                productName : formRef.current.productName.value,
                price: formRef.current.price.value,
                category : formRef.current.category.value,
                image : formRef.current.image.value,
            }
            setProducts(obj);
        }

  return (
    <div className='bg-white w-80'>
        <form  onSubmit={handleSumbit} className='flex flex-col p-6 rounded gap-4'>
            <input ref={(e) => (formRef.current.productName = e)} className='p-2 border border-gray-400 rounded' type="text" placeholder='products name' />
            <input ref={(e) => (formRef.current.price = e)} className='p-2 border border-gray-400 rounded' type="text"  placeholder='price'/>
             <span>select a category:</span>
             <select ref={(e) => (formRef.current.category = e)} className='p-2 border border-gray-400 rounded'>
                <option value="MENS">mens</option>
                <option value="WOMEN">womens</option>
                <option value="KIDS">kids</option>

            </select>
            <input ref={(e) => (formRef.current.image = e)} className='p-2 border border-gray-400 rounded' type="text" placeholder='image'/>
            <button  className='p-2 bg-blue-600 text-white rounded'>CREATE</button>
        </form>
        <h1>{products.productName}</h1>
        <h1>{products.price}</h1>
        <h1>{products.category}</h1>
        <h1>{products.image}</h1>
    </div>
  )
}

export default Form