import React from 'react'
import { useForm } from 'react-hook-form';

const RHF = () => {

    let {
        reset,
        handleSubmit,
        register,
        formState:{errors},
    } = useForm();
  

  return (
    <div>
        <h1>REACT HOOK FORM</h1>
        <div className='bg-white w-80'>
        <form  onSubmit={handleSubmit((data)=> {
            console.log(data)
        })} className='flex flex-col p-6 rounded gap-4'>
            <input 
            {...register("productName")} 
            className='p-2 border border-gray-400 rounded' type="text" placeholder='products name' />
            <input 
             {...register("price")} 
             className='p-2 border  border-gray-400 rounded'
              type="text"  placeholder='price'/>
             <input 
              {...register("category")} 
             className='p-2 border border-gray-400 rounded' type="text" placeholder='category' />
            <input 
             {...register("image")} 
             className='p-2 border border-gray-400 rounded' type="text" placeholder='image'/>
            <button  className='p-2 bg-blue-600 text-white rounded'>CREATE</button>
        </form>
        
    </div>
    </div>
  )
}

export default RHF