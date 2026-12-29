 import React, { useEffect, useState } from 'react'
 import axios from 'axios'
import UserCard from '../components/Usercard'
import { axiosInstance } from '../config/axiosinstance'
 
 const UsersPage = () => {

    const [usersData, setUsersData] = useState([])
    const [isLoading, setIsLoading] = useState(true)


    let getDataUser = async() => {
      try {
        let res = await axiosInstance.get("/users"); 
        console.log(res);
        setUsersData(res.data);
        setIsLoading(false)
      } catch (error) {
        console.log("error in api is",error);
      }
    }
   useEffect(() => {
     getDataUser();
   },[])

   if(isLoading) return <h1 className='text-3xl'>users Loading...</h1>


   return (
     <div className='grid grid-cols-4 gap-5'>
        {
          usersData.map((val) => (
            <UserCard key={val.id} user={val}/>
          ))
        }
     </div>
   )
 }
 
 export default UsersPage