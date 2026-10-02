import chartUp from "../../assets/chart-up.svg";
import chartDown from "../../assets/chart-down.svg";

const TableRow = ({ coin }) => {
  return (
    <tr className="p-2">
        <td className="">
            <div className="flex items-center gap-x-3">
                <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
                <span className="text-gray-50 text-md font-semibold">{coin.symbol.toUpperCase()}</span>
            </div>
        </td>
        <td className="">{coin.name}</td>
        <td className="">${coin.current_price.toLocaleString()}</td>
        <td className="">%{coin.price_change_percentage_24h}</td>
        <td className="">{coin.total_volume.toLocaleString()}</td>
        <td className="">
            <img src={coin.price_change_percentage_24h > 0 ? chartUp : chartDown} alt={coin.name} />
        </td>
    </tr>
  );
};
export default TableRow;