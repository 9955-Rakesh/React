import React, { useState } from 'react'


const Register = ({setToggle,setUsers}) => {

const [formData, setFormData] = useState({
  name: "",
  email:"",
  password: "",
})




const handlechange = (e) => {
    let {name,value} = e.target;
        setFormData({...formData, [name]: value})
        
};  

const handleSubmit = (e) => {
  e.preventDefault();
  setUsers ((prev) => [...prev, formData]);
  setFormData({
          name:"",
          email:"",
          password:"",
          image:"",
        })
        
};

  return (
    <div className='bg-white w-90 p-6 rounded-xl flex flex-col gap-4'>
        <h1>Register</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4" action="">
          <input required  value={formData.name} onChange={handlechange} name = "name" className='p-2  border border-gray-400 rounded' type="text" placeholder='Name' />
          <input required  value={formData.name} onChange={handlechange} name = "image" className='p-2  border border-gray-400 rounded' type="url" placeholder='image' />


          <input required value={formData.email} onChange={handlechange} name="email" className='p-2  border border-gray-400 rounded' type="Email" placeholder='Email' />
          <input  required value={formData.password} onChange={handlechange} name="password" className='p-2  border border-gray-400 rounded' type="password" placeholder='password' />
          <button className='p-2 bg-blue-600 text-white rounded'>Register</button>

        </form>
        <p>Already Have an Account?<span 
        onClick={() => setToggle((prev) => !prev)}
        className='text-blue-600 cursor-pointer'>Login here</span></p>
   </div>
  )
}

export default Register