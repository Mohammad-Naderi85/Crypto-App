import { createContext, useState } from "react";

export const CryptoContext = createContext();

const CryptoProvider = ({ children }) => {
  const [coins, setCoins] = useState([]);

  return (
    <CryptoContext.Provider value={{ coins, setCoins }}>
        {children}
    </CryptoContext.Provider>
  );
};

export default CryptoProvider;