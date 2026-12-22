import { createContext,useState } from "react";

 export let MyShop  = createContext();

 
 export  const MyShopContextProvider = ({children}) => {

      const [iscartopen, setIsCartOpen] = useState(false)
      const [cartitems, setCartItems] = useState([])

        return <MyShop.Provider value={{iscartopen,setIsCartOpen,cartitems,setCartItems}}>{children}</MyShop.Provider>
 };