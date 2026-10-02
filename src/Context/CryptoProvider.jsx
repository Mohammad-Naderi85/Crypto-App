import { createContext, useState } from "react";

export const CryptoContext = createContext();

const CryptoProvider = ({ children }) => {
  const [coins, setCoins] = useState([]);
  // For Pagination
  const [page, setPage] = useState(1);

  return (
    <CryptoContext.Provider value={{ coins, setCoins, page, setPage }}>
        {children}
    </CryptoContext.Provider>
  );
};

export default CryptoProvider;