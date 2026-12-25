import React, { useContext } from 'react'
import { MyStore } from '../context/Mycontext'


const Navbar = () => {

  let {setToggle} = useContext(MyStore)

  return (
    <div className='bg-black text-white rounded p-5 flex items-center justify-between'>
        <div>logo</div>
        <div className='flex gap-10 text-xl'>
            <p onClick={() => setToggle(false)} className='cursor-pointer'>Home</p>
            <p onClick={() => setToggle(true)} className='cursor-pointer'>Cart</p>
        </div>
        <button>Login</button>
    </div>
  )
}

export default Navbar