import React from 'react'

const Usercard = ({user,setToggle,setUsers}) => {


  return (
    <div className=' p-4 border border-black-400 rounded flex flex-col bg-black text-white  gap-4'>
        <div className='h-40  w-40'>
            <img
            className='object-cover h-full w-full rounded-xl'
             src={user.image} alt="" />
        </div>
        <div className='flex flex-col gap-1'>
            <h1>{user.name}</h1>
            <p className='text-sm'>{user.email}</p>
            <p className='text-sm'>{user.conatct}</p>
        </div>
        <div className='flex w-full justify-between gap-4'>
            <button onClick={
                () => setToggle(current => !current)
            } className='bg-yellow-700 text-white py-2 px-3 rounded'>Update</button>
            <button 
            onClick={() => {
                setToggle(null);
            }}
            className='bg-red-700 text-white py-2 px-3 rounded'>Delete</button>
        </div>
    </div>
  )
}

export default Usercard