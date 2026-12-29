import React, { useContext } from 'react'
import { useNavigate, NavLink } from 'react-router'
import { Auth } from '../context/AuthContext'
import { toast } from 'react-toastify'

const Navbar = () => {

    const {setLoggedInUser} = useContext(Auth)
    const navigate = useNavigate()

  return (
    <div className='border-r border-gray-500 flex flex-col justify-between' >

      <div className='flex flex-col gap-10 '>
      <h1 className='text-3xl font-semibold'>E-COM</h1>


      <div className='flex flex-col  p-3 gap-6 ml-5'>
      
    <NavLink className={({isActive}) => isActive?" font-semibold text-semibold text-red-500 border-b border-gray-500":"text-black border-b border-gray-500" } to={"/main"} end>Home</NavLink>
    <NavLink className={({isActive}) => isActive?" font-semibold text-semibold text-red-500 border-b border-gray-500":"text-black border-b border-gray-500" } to={"/main/users"}>Users</NavLink>
    <NavLink className={({isActive}) => isActive?" font-semibold text-semibold text-red-500 border-b border-gray-500":"text-black border-b border-gray-500" } to={"/main/products"}>Products</NavLink>
      </div>
    </div>
      <button 
      onClick={() => {
        localStorage.removeItem('LoggedinUser');
        toast.warn("user logged out")
        setLoggedInUser(null);
        navigate('/', { replace: true })
      }}
      className='py-3 bg-red-600 text-white rounded cursor-pointer'>Logout</button>
      
    </div>
  )
}

export default Navbar