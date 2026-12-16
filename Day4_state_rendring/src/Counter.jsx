import React, { useState } from 'react'

const Counter = () => {
    console.log("represent renrendring..")
    let [count , setCount] = useState(0);
    
  return (
    <div>
        <h1>count - {count}</h1>
        <button onClick={()=>{
            setCount((prev)=> prev + 1);
            setCount((prev)=> prev + 1);// yaha pr rendring ek baar and badhega 3 se 
                // kuch bhi ho jaye ek setfunction ke andar wo ek baar hi rendring krti hai bss itna yaad rkho

            setCount((prev)=> prev + 1);


        }}
        >increment</button>
    </div>
  );
};

export default Counter