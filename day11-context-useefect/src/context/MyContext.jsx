import { createContext, useState } from "react";


// CONSUMER
 export  const MyStore = createContext();


// PROVIDER
 export  const ContextProvider = ({children}) => {
    console.log("context rendring")

    const [count, setCount] = useState(0)

    return <MyStore.Provider value={{count,setCount}}>{children}</MyStore.Provider>;
};