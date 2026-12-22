import { createContext, useState } from "react";
// ye store provide krti hai
 export const MyStore = createContext();



// ye provider provide krti hai jo ki cutomer lata hai and saaman bhi deta hai
 export const ContextProvider = ({children}) => {

    const [centralvalue, setCentralValue] = useState("me central ka data hu")


    // yaha pr value se hi prop accept hota hai fix keyword hai maan lo
    return <MyStore.Provider value={centralvalue}>{children}</MyStore.Provider>
} 