import { useContext, useEffect, useState } from "react";

import { CryptoContext } from "../../context/CryptoProvider";
import { cryptoApi, getCoinsList } from "../../services/cryptoApi";
import TableRow from "./TableRow";
import { RotatingLines } from "react-loader-spinner";

const TableCoins = () => {
  const { coins, setCoins } = useContext(CryptoContext);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    cryptoApi.get(getCoinsList())
        .then((res) => {
            setCoins(res.data);
            setIsLoading(false);
        });
  }, []);

  return (
    <>
        {isLoading ? (
            <div className="text-center mx-auto flex justify-center my-20">
                <RotatingLines
                    visible={true}
                    height="96"
                    width="96"
                    color="blue"
                    strokeWidth="3"
                    animationDuration="0.75"
                    ariaLabel="rotating-lines-loading"
                />
            </div>
            
        ): (
            <div className="overflow-x-auto rounded-2xl bg-slate-800 my-20">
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
        )}
    </>
  );
};

export default TableCoins;