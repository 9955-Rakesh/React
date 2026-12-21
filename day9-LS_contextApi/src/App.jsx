import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Usercard from './components/Usercard'
import Form from './components/Form'

const App = () => {

  let obj = {
    name:"petu ram",
    age:25,
    post:"thali",
  };

  localStorage.setItem("user" ,JSON.stringify(obj));

  let lsd = localStorage.getItem("user");
  let res= JSON.parse(lsd);
  console.log(res)


const [toggle, setToggle] = useState(true);
 const [users, setUsers] = useState([])
  return (
    <div className='p-3 h-screen flex flex-col gap-4 bg-gray-600'>
      <Navbar  setToggle={setToggle}/>

    {toggle ? (<div className='flex  gap-4'>
       {
        users.map((elem) => {
          return  <Usercard setToggle={setToggle}  setUsers={setUsers} user={elem}/>
        })
       }
      </div>) : (<div className='flex justify-center items-center h-[70%]'>
        <Form setUsers={setUsers}  setToggle={setToggle}/>
      </div>
    
    )}
    </div>
  )
}

export default App