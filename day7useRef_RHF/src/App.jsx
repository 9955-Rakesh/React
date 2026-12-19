import React from 'react'
import Form from './components/Form'
import RHF from './components/RHF'

const App = () => {
  return (
    <div className='h-screen p-5 w-full bg-gray-300'>
      <h1 className='mb-8'>FORM</h1>
      {/* <Form /> */}
      <RHF />
    </div>
  )
}

export default App