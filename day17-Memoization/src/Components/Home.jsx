import React from 'react'

const Home = ({users}) => {
    console.log("Home rendering...")

  return (
    <div>
        <h1>This is Home </h1>
    </div>
  )
}

export default React.memo(Home)