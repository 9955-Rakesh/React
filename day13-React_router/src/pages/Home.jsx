import React from 'react'
import { Outlet } from 'react-router'

const Home = () => {
  return (
    <div>
        <h1>This is home page</h1>
        <Outlet to={"homies"}/>
    </div>
  )
}

export default Home