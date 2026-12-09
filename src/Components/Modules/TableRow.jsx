import chartUp from "../../assets/chart-up.svg";
import chartDown from "../../assets/chart-down.svg";
import { useContext } from "react";
import { CryptoContext } from "../../context/CryptoProvider";
import { cryptoApi, getMarketChart } from "../../Services/cryptoApi.js";

const TableRow = ({ coin }) => {
  const { currency, setChart } = useContext(CryptoContext);

  const showChartModalHandler = () => {
    cryptoApi.get(getMarketChart(coin.id))
      .then((res) => {
        setChart({ ...res.data, coin });
        console.log(res.data)
      }).catch((err) => {
        alert(err.message)
      });
  };

  const currencyUnit = () => {
    if(currency === "usd") return "$";
    else if(currency === "eur") return "€";
    else return "¥";
  };
  return (
    <tr className="p-2 border-b border-gray-500 cursor-pointer" onClick={showChartModalHandler}>
        <td className="px-8 py-5 text-white">
            <div className="flex items-center gap-x-3">
                <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
                <span className="text-gray-50 text-md font-semibold">{coin.symbol.toUpperCase()}</span>
            </div>
        </td>
        <td className="px-8 py-5 text-white">{coin.name}</td>
        <td className="px-8 py-5 text-white">{currencyUnit()}{coin.current_price.toLocaleString()}</td>
        <td className="px-8 py-5 text-white">%{coin.price_change_percentage_24h}</td>
        <td className="px-8 py-5 text-white">{coin.total_volume.toLocaleString()}</td>
        <td className="px-8 py-5 text-white min-w-36">
            <img src={coin.price_change_percentage_24h > 0 ? chartUp : chartDown} alt={coin.name} className="w-20 h-20 md:w-auto md:h-auto" />
        </td>
    </tr>
  );
};
export default TableRow;