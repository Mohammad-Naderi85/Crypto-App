import { useContext, useState } from "react";
import { CryptoContext } from "../../context/CryptoProvider";
import { convertData } from "../../helpers/converData";
import { ResponsiveContainer, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart } from 'recharts';

const ChartModal = () => {
  const [type, setType] = useState("prices");
  const { chart, setChart } = useContext(CryptoContext);
  console.log(chart.coin)


  const typeHandler = (e) => {
    if(e.target.tagName === "BUTTON") {
      const type = e.target.innerText.toLowerCase().replace(" ", "_");
      setType(type);
    };
  };

  return (
    <div className="fixed top-0 right-0 backdrop-blur-xs w-full min-h-screen px-5 overflow-y-auto">
      <button className="bg-gray-500 text-white rounded-lg p-1 my-6 ml-0 md:ml-6 cursor-pointer focus:outline-2 focus:outline-offset-4 focus:outline-blue-500" onClick={() => setChart(null)}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="max-w-3xl w-full min-h-80 overflow-y-auto bg-slate-800/80 border border-gray-500 rounded-2xl mx-auto p-8">
        <div className="w-full h-auto outline-0">
          <div className="flex items-center gap-x-3 mb-10">
            <img src={chart.coin.image} alt={chart.coin.name} className="w-10 h-10 rounded-full" />
            <h4 className="text-white text-lg font-bold">{chart.coin.name}</h4>
          </div>
          <div className="w-full h-[300px]">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <LineChart
                width={400}
                height={400}
                data={convertData(chart, type)}
              >
                <Line
                  type="monotone"
                  stroke="#155dfc"
                  dataKey={type}
                  strokeWidth="2px"
                />
                <XAxis dataKey="date" hide />
                <YAxis dataKey={type} domain={["auto", "auto"]} />
                <CartesianGrid stroke="#ffffff4f" />
                <Legend />
                <Tooltip />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center gap-x-5 mt-5 md:mt-0" onClick={typeHandler}>
            <button className={`px-3 py-2 text-sm rounded-lg cursor-pointer focus:outline-1 focus:outline-offset-4 focus:outline-blue-600 ${type === "prices" ? "text-white bg-blue-600" : "text-blue-500 border border-blue-500 bg-transparent"}`}>Prices</button>
            <button className={`px-3 py-2 text-sm rounded-lg cursor-pointer focus:outline-1 focus:outline-offset-4 focus:outline-blue-600 ${type === "market_caps" ? "text-white bg-blue-600" : "text-blue-500 border border-blue-500 bg-transparent"}`}>Market Caps</button>
            <button className={`px-3 py-2 text-sm rounded-lg cursor-pointer focus:outline-1 focus:outline-offset-4 focus:outline-blue-600 ${type === "total_volumes" ? "text-white bg-blue-600" : "text-blue-500 border border-blue-500 bg-transparent"}`}>Total Volumes</button>
          </div>

          <div className="flex justify-between items-center mt-6">
            <p className="font-semibold text-white">prices: <span className="font-bold">${chart.coin.current_price}</span></p>
            <p className="font-semibold text-white">ATH: <span className="font-bold">${chart.coin.ath}</span></p>
            <p className="font-semibold text-white">Market Cap: <span className="font-bold">${chart.coin.market_cap}</span></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartModal;