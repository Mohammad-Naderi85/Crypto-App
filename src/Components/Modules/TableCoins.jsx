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
            console.log(res)
        });
  }, []);

  return (
    <>
        {isLoading ? (
            <div className="text-center mx-auto flex justify-center mt-20">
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
            <table className="w-full border-collapse mt-20">
                <thead className="border-b border-gray-300 pb-2 mb-5 text-left">
                    <tr className="">
                        <th className="text-white pb-2">Coin</th>
                        <th className="text-white pb-2">Name</th>
                        <th className="text-white pb-2">Price</th>
                        <th className="text-white pb-2">24h</th>
                        <th className="text-white pb-2">Total Volume</th>
                        <th className="text-white pb-2"></th>
                    </tr>
                </thead>
                <tbody>
                    {coins.map((coin) => (
                        <TableRow coin={coin} key={coin.id} />
                    ))}
                </tbody>
            </table>
        )}
    </>
  );
};

export default TableCoins;