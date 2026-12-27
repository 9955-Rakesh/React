import { createContext, useState } from "react";

export const MyStore = createContext(null);

export const ContextProvider = ({ children }) => {
  const [productsData, setProductsData] = useState([]);
  console.log(productsData)
  return (
    <MyStore.Provider value={{ productsData, setProductsData }}>
      {children}
    </MyStore.Provider>
  );
};