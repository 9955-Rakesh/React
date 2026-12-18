
// THIS IS BRUTE APPROACH INSIDE A FORM HANDLING

// import React, { useState } from "react";

// const Web = () => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   return (
//     <div className="flex flex-col w-60 gap-2" >
//       <input
//         className="border-2"
//         onChange={(e) => {
//           setName(e.target.value);
//         }}
//         type="text"
//         placeholder="Name"
//       />
//       <input
//         className="border-2"
//         onChange={(e) => {
//           setEmail(e.target.value);
//         }}
//         type="text"
//         placeholder="Email"
//       />
//       <input
//         className="border-2"
//         onChange={(e) => {
//           setPassword(e.target.value);
//         }}
//         type="text"
//         placeholder="Password"
//       />
    
//     <h1>This is name :- {name}</h1>
//     <h1>This is email :- {email}</h1>
//     <h1>This is password :- {password}</h1>
//     </div>
//   );
// };

// export default Web;


// THIS IS YOUR BETTER APPROACH FOR FORM HANDLING..

import React, { useState } from 'react'

const Web = () => {

    const [formData,setFormData] = useState({
      // name:"" yaha pr object hai agr issi se mila toh le lega nii toh kuch or name se rahega toh usi se new string bna lega khud ka 
    })
    console.log(formData);
  return (
    <div className='flex flex-col gap-5 border-2 w-60'>
        <input type="text" placeholder='Name' onChange={(e) =>setFormData({...formData , name: e.target.value})} />
        <input type="text" placeholder='Email' onChange={(e) => setFormData({...formData , email: e.target.value})} />
        <input type="text" placeholder='password'  onChange={(e) => setFormData({...formData , password: e.target.value})}/>

    </div>
  )
}

export default Web



// OPTIMIZED APPROACH
// import React, { useState } from 'react'

// const Web = () => {

//     const [formData,setFormData] = useState({})

//     const HandlingData = (e)=>{
//         setFormData({...formData , [e.target.name]: e.target.value})
//     }  
//     console.log(formData)

//   return (
//     <div>
//         <input type="text" placeholder='Name' name="name" onChange={HandlingData}/>
//         <input type="text" placeholder='Email' name="email" onChange={HandlingData}/>
//         <input type="text" placeholder='password'  name="password" onChange={HandlingData}/>
//     </div>
//   )
// }

// export default Web