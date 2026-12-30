import React from 'react'
import Home from './Components/Home'
import About from './Components/About'
import { useState } from 'react'
import { useCallback } from 'react'
import { useMemo } from 'react'

const App = () => {
  

  const [count, setCount] = useState(0)
  const [users, setUsers] = useState({name:"raghav" ,id:789});

  console.log("App rendring");

  let calculation = useMemo( () => {
    console.log("calculation is running...")
    let sum = 0;

    for(let i=0 ; i < 10000000 ; i++){
      sum += i;
    }
    return sum;
  },[]);

    console.log(calculation);

  let greet = useCallback(() => {
    () => {
    console.log("Hey Good Evevning .....");
  }
  }, [users]);

  return (
    <div> 
      <h1>count is : {count}</h1>
      <button onClick={() => setCount(count+1)}>increment</button>
      <h2>name : {users.name}</h2>
      <button onClick={() => setUsers({...users, name:"Ranjeet"})}>change name {" "}</button>
      <h2> My  calculation is { calculation}</h2>
      <Home greet= {greet} />
      <About greet={greet} />
    </div>
  )
}

export default App