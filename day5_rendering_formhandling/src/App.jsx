import React, { useState } from 'react'

const App = () => {

    const [count, setCount] = useState(0);
    let [user, setUser] = useState({
      name:"Rakesh"
    })

  return (
    <div>
      <h1>Count - {count}</h1>
      {/* yaha pr hmesa yaad rkhna ye reference ke tor pr call ho rha hai object ke through har bar new obj bnega or yaha hmesa hme user.value pss krna padt ahai  */}
      <h1>name - {user.name}</h1>   
      <button onClick={() =>{
        setCount(count+1);
      }}>increment</button>
      <button  onClick={() => {
    user.name = "Aman";
}}>change name</button>
    </div>
  )
}

export default App