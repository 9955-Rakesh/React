import React from 'react'

const Navbar = ({setToggle}) => {
  return (
    <div className='p-4 text-white rounded flex items-center bg-black justify-between'>
        <div>
            <img
            className='rounded-full'
            width={35}
            src="https://imgs.search.brave.com/Fs6gc1rcWmEi4PkqZ-btPLdh2kqDy9_ivE5qvoPvSLE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L2ZyZWUtdmVjdG9y/L3VzZXItY2lyY2xl/cy1zZXRfNzgzNzAt/NDcwNC5qcGc_c2Vt/dD1haXNfaHlicmlk/Jnc9NzQwJnE9ODA" alt="" />
        </div>
        <div className='flex gap-6 font-semibold'>
            <p>Home</p>
            <p>About</p>
            <p>Contact</p>
        </div>
        <button onClick={() =>{
            setToggle((prev) => !prev)
        }} className='p-2 bg-blue-700 text-white cursor-pointer rounded'>Create user</button>
    </div>
  )
}

export default Navbar