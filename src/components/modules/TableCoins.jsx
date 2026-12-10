import { useContext, useEffect, useState } from "react";

import { CryptoContext } from "../../context/CryptoProvider.jsx";
import { cryptoApi, getCoinsList } from "../../services/cryptoApi.js";
import TableRow from "./TableRow.jsx";
import { RotatingLines } from "react-loader-spinner";
import Pagination from "./Pagination.jsx";
import Filters from "./Filters.jsx";

const TableCoins = () => {
  const [coins, setCoins] = useState([]);
  const { page, currency } = useContext(CryptoContext);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    setIsLoading(true);
    cryptoApi.get(getCoinsList(page, currency))
        .then((res) => {
            setCoins(res.data);
            setIsLoading(false);
        });
  }, [page, currency]);

  return (
    <>
        {isLoading ? (
            <div className="text-center mx-auto flex justify-center my-20">
                <RotatingLines
                    visible={true}
                    height="96"
                    width="96"
                    color="#fff"
                    strokeWidth="3"
                    animationDuration="0.75"
                    ariaLabel="rotating-lines-loading"
                />
            </div>
            
        ): (
            <>
                <Filters />
                <div className="overflow-x-auto rounded-2xl bg-slate-800">
                    <table className="table w-full border-collapse">
                        <thead className="border-b border-gray-500 pb-2 mb-5 text-left rounded-2xl bg-slate-600">
                            <tr className="">
                                <th className="text-white px-8 py-5">Coin</th>
                                <th className="text-white px-8 py-5">Name</th>
                                <th className="text-white px-8 py-5">Price</th>
                                <th className="text-white px-8 py-5">24h</th>
                                <th className="text-white px-8 py-5">Total Volume</th>
                                <th className="text-white px-8 py-5"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {coins.map((coin) => (
                                <TableRow coin={coin} key={coin.id} />
                            ))}
                        </tbody>
                    </table>
                </div>
                <Pagination />
            </>
        )}
    </>
  );
};

export default TableCoins;