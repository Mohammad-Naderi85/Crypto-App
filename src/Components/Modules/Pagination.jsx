import { useContext, useState } from "react";
import { CryptoContext } from "../../context/CryptoProvider";

const Pagination = () => {
  const { page, setPage } = useContext(CryptoContext);

  const previosHandler = () => {
    if(page <= 1) return;
    setPage(previosPage => previosPage - 1);
  };
  const nextHandler = () => {
    if(page >= 10) return;
    setPage(previosPage => previosPage + 1);
  };
  return (
    <div className="flex justify-center items-center text-center my-10 space-x-6">
        <button className={`px-3 py-2 text-sm text-white bg-blue-600 rounded-lg cursor-pointer focus:outline-1 focus:outline-offset-4 focus:outline-blue-600 ${page === 1 && 'opacity-50 pointer-events-none'}`} onClick={previosHandler}>Previos</button>
        <p className={`text-lg cursor-pointer ${page === 1 ? 'text-blue-600' : 'text-white'}`} onClick={() => setPage(previosPage => previosPage = 1)}>1</p>
        <p className={`text-lg cursor-pointer ${page === 2 ? 'text-blue-600' : 'text-white'}`} onClick={() => setPage(previosPage => previosPage = 2)}>2</p>
        {page > 2 && page < 9 && (
            <>
                <p className="text-white text-lg cursor-pointer">...</p>
                <p className="text-blue-600 text-lg cursor-pointer">{page}</p>
            </>
        )}
        <p className="text-white text-lg cursor-pointer">...</p>
        <p className={`text-lg cursor-pointer ${page === 9 ? 'text-blue-600' : 'text-white'}`} onClick={() => setPage(previosPage => previosPage = 9)}>9</p>
        <p className={`text-lg cursor-pointer ${page === 10 ? 'text-blue-600' : 'text-white'}`} onClick={() => setPage(previosPage => previosPage = 10)}>10</p>
        <button className={`px-3 py-2 text-sm text-white bg-blue-600 rounded-lg cursor-pointer focus:outline-1 focus:outline-offset-4 focus:outline-blue-600 ${page === 10 && 'opacity-50 pointer-events-none'}`} onClick={nextHandler}>Next</button>
    </div>
  );
};

export default Pagination;