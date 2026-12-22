import React, { useState } from 'react'
import Comp1 from './components/Comp1'
// import Comp2 from './components/Comp2'
// import Comp3 from './components/Comp3'
// import Comp4 from './components/Comp4'
import Nestedcomp from './components/Nestedcomp'

const TestComponents = () => {

    const [data, setData] = useState("Hey this is central data"); 
    console.log(data)
  return (
    <div className='bg-gray-400 h-screen text-4xl'>
        <h1>All components</h1> 
        <Comp1 />
        
    </div>
  )
}

export default TestComponents