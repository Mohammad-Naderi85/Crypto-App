import chartUp from "../../assets/chart-up.svg";
import chartDown from "../../assets/chart-down.svg";

const TableRow = ({ coin }) => {
  return (
    <tr>
        <td>
            <div>
                <img src={coin.image} alt={coin.name} />
                <span>{coin.symbol.toUpperCase()}</span>
            </div>
        </td>
        <td>{coin.name}</td>
        <td>${coin.current_price.toLocaleString()}</td>
        <td>%{coin.price_change_percentage_24h.toFixed(2)}</td>
        <td>{coin.total_volume.toLocaleString()}</td>
        <td>
            <img src={coin.price_change_percentage_24h > 0 ? chartUp : chartDown} alt="" />
        </td>
    </tr>
  );
};
export default TableRow;