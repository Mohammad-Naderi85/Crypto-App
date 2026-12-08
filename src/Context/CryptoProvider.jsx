import { createContext, useState } from "react";

export const CryptoContext = createContext();

const CryptoProvider = ({ children }) => {
  const [coins, setCoins] = useState([]);
  // For Pagination
  const [page, setPage] = useState(1);
  // For Filters
  const [currency, setCurrency] = useState("usd");
  // If Searching Show Overlay
  const [searchOverlay, setSearchOverlay] = useState(false);
  const [isSearch, setIsSearch] = useState(false);

  return (
    <CryptoContext.Provider value={{ coins, setCoins, page, setPage, currency, setCurrency, isSearch, setIsSearch, searchOverlay, setSearchOverlay }}>
        {children}
    </CryptoContext.Provider>
  );
};

export default CryptoProvider;