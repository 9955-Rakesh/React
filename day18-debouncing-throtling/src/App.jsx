import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [searchData, setSearchData] = useState(null)
  const [productsData, setProductsData] = useState([])
  const [scrollY, setScrollY] = useState(null)

  let throtle = false;

  let getProducts = async() => {
     let res = await axios.get("https://fakestoreapi.com/products")
     setProductsData(res.data);
  }

  let filterData = () => {
    console.log("filter running");
    let result = productsData.filter((val) => {
      return val.title.toLowerCase().includes(searchData.toLowerCase());
    })
    setProductsData(result)
  }
// Debouncing
 useEffect(() => {
  if(!searchData) return; 
  let timeout = setTimeout(() => {
    filterData();
  }, 700);

  return () => clearTimeout(timeout); // ye tab chlega jab new aayega purana jayega ..
},[searchData])

// Throtling 

useEffect(() => {


  let handlescroll = () => {
      if(throtle) return;
    throtle = true;
    console.log("scroll trigerd....")
    setScrollY(window.scrollY);

    setTimeout(() => {
      throtle = false;
    }, 5000);
  }
  window.addEventListener("scroll",handlescroll);

  return () => window.removeEventListener("scroll" , handlescroll);
},[])

    useEffect(() => {
      getProducts();
    }, [])

  return (
    <div>
     <h1>Debouncing....</h1>
    
    <input
    style={{padding:"20px 30px"}}
    type="text" placeholder='Search Products...'  onChange={(e) => setSearchData(e.target.value)}/>

    {
      productsData.map((val) => {
        return <h1 key={val.id}>{val.title}</h1>
      }) 
    }

    </div>
  )
}

export default App