import { createContext, useState } from "react";

export const CryptoContext = createContext();

const CryptoProvider = ({ children }) => {
  // For Pagination
  const [page, setPage] = useState(1);
  // For Filters
  const [currency, setCurrency] = useState("usd");
  // For Chart Modal
  const [chart, setChart] = useState(null);

  return (
    <CryptoContext.Provider value={{ page, setPage, currency, setCurrency, chart, setChart }}>
        {children}
    </CryptoContext.Provider>
  );
};

export default CryptoProvider;