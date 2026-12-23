import React, { useContext } from 'react'
import { MyStore } from '../context/MyContext'

const Home = () => {

    let {count,setCount} = useContext(MyStore);

    console.log("home rendring...")

  return (
    <div>
        <h1>Hey HOME HAi yehh....</h1>
         <h1>hello - {count} </h1>

      <button onClick={() => {
        setCount(count + 1)
      }}>Increament</button>
    </div>
  )
}

export default Home