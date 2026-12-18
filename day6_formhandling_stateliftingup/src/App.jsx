import React, { useState } from 'react'
import Login from './components/Login'
import Register from './components/Register'
import UserCard from './components/UserCard'


const App = () => {

  const [toggle, setToggle] = useState(true)
  const [users, setUsers] = useState([]);

  return (
    <div className='bg-gray-300 h-screen flex justify-center items-center'>
        {toggle ?  <Register setUsers={setUsers}  setToggle={setToggle} /> : (
          users.map((elem) => <UserCard user={elem}/>)
        ) }
    </div>
  )
}

export default App