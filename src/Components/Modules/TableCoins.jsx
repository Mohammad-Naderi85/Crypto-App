import { useContext, useEffect, useState } from "react";

import { CryptoContext } from "../../Context/CryptoProvider";
import { cryptoApi, getCoinsList } from "../../Services/cryptoApi";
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
            <RotatingLines
                visible={true}
                height="96"
                width="96"
                color="blue"
                strokeWidth="3"
                animationDuration="0.75"
                ariaLabel="rotating-lines-loading"
            />
            
        ): (
            <table className="mt-10">
                <thead>
                    <tr>
                        <th className="text-white">Coin</th>
                        <th className="text-white">Name</th>
                        <th className="text-white">Price</th>
                        <th className="text-white">24h</th>
                        <th className="text-white">Total Volume</th>
                        <th className="text-white"></th>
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