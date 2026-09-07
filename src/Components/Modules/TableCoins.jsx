import { useContext, useEffect } from "react";

import { CryptoContext } from "../../Context/CryptoProvider";
import axios from "axios";
import { cryptoApi, getCoinsList } from "../../Services/cryptoApi";
import TableRow from "./TableRow";

const TableCoins = () => {
  const { coins, setCoins } = useContext(CryptoContext);
  
  useEffect(() => {
    cryptoApi.get(getCoinsList())
        .then((res) => setCoins(res.data));
  }, []);

  return (
    <>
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
    </>
  );
};

export default TableCoins;