import { createContext, useState } from "react";

export let MyStore = createContext()

export const ContextProvider = ({children}) => {
    
        const IncrementQuantity = (id) => {
            setProductitems((prev) => {
                return prev.map((val) => {
                    return val.id === id ?{...val,quantity:val.quantity+1}:val;
                });
            });
        } 

         const DecrementQuantity = (id) => {
            setProductitems((prev) => {
                return prev.map((val) => {
                    return val.id === id ?{...val,quantity:val.quantity-1}:val;
                });
            });
        } 


    const [toggle, setToggle] = useState(false)

    const [productitems, setProductitems] = useState([])
    console.log(productitems)
  
    return <MyStore.Provider value={{setToggle,toggle,productitems,setProductitems,IncrementQuantity,DecrementQuantity}}>
        {children}
    </MyStore.Provider>
}