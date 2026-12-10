import { useContext, useEffect, useState } from "react";
import { CryptoContext } from "../../context/CryptoProvider";
import { cryptoApi, getCoin, getMarketChart, getSearchCoins } from "../../Services/cryptoApi";
import { RotatingLines } from "react-loader-spinner";

const Filters = () => {
  const [search, setSearch] = useState("");
  const [isSearch, setIsSearch] = useState(false);
  const [searchCoins, setSearchCoins] = useState([]);
  const [coinData, setCoinData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const { currency, setCurrency, setChart } = useContext(CryptoContext);


  useEffect(() => {
    setIsLoading(true);
    setIsSearch(true);
    setSearchCoins([]);

    if(!search) {
      setIsLoading(false);
      setIsSearch(false);
      return;
    };
    const controller = new AbortController();
    const timeout = setTimeout(() => {
      cryptoApi.get(getSearchCoins(search), { signal: controller.signal })
          .then((res) => {
            if(res.data.coins) setSearchCoins(res.data.coins);
            else alert(res.status.error_message);
            
            setIsLoading(false);
            setIsSearch(true);
          }).catch((err) => {
            if(err.name !== 'AbortError' && err.name !== 'CanceledError' && err.message !== 'canceled') alert(err.message)
          });
      }, 800);

    return () => {
      controller.abort();
      clearTimeout(timeout);
    };
  }, [search]);



  const showChartModalHandler = async (coin) => {
      try {
        const coinRes = await cryptoApi.get(getCoin(coin.id));
        setCoinData(coinRes.data);
        const coinDetail = {
          name: coinRes.data.name,
          image: coinRes.data.image.thumb,
          current_price: coinRes.data.market_data.current_price.usd,
          ath: coinRes.data.market_data.ath.usd,
          market_cap: coinRes.data.market_data.market_cap.usd,
        };

        const chartRes = await cryptoApi.get(getMarketChart(coin.id));
        setChart({ ...chartRes.data, coin: coinDetail, });
      } catch (err) {
        alert(err.message)
      };
  };

  return (
    <>
      <div className="mb-5 mt-10 flex items-center gap-x-3 relative">
        <div className="flex items-center gap-x-3 w-full">
          <input
            type="search"
            placeholder="Search ..."
            className="w-3/5 sm:w-4/5 md:w-[25%] px-5 py-3 bg-slate-600 text-white rounded-2xl focus:outline-2 focus:outline-blue-500 focus:outline-offset-4 placeholder:text-white"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select className="w-2/5 md:w-1/5 lg:w-auto px-5 py-3 bg-slate-600 text-white rounded-2xl focus:outline-2 focus:outline-blue-500 focus:outline-offset-4 placeholder:text-white" value={currency} onChange={(e) => setCurrency(e.target.value)}>
            <option value="usd">USD</option>
            <option value="eur">EUR</option>
            <option value="jpy">JPY</option>
          </select>
        </div>

        {/* Search Result */}
        {isSearch && (
          <div className="bg-slate-600 p-5 w-3/5 sm:w-[25%] h-96 overflow-y-auto rounded-2xl absolute top-16 shadow-sm shadow-slate-500 flex flex-col justify-center items-center">
            {isLoading && (
              <div className="text-center flex justify-center items-center">
                <RotatingLines
                    visible={true}
                    height="30"
                    width="30"
                    color="#fff"
                    strokeWidth="3"
                    animationDuration="0.75"
                    ariaLabel="rotating-lines-loading"
                />
              </div>
            )}

            {!searchCoins.length && !isLoading ? <p className="text-center text-white">Not Found !</p> : (
              searchCoins.map((coin) => (
                <div className="w-full flex items-center gap-x-2 py-5 border-b border-gray-500 first:pt-0 first:border-t-0 last:border-b-0 last:pb-0 cursor-pointer" key={coin.id} onClick={() => showChartModalHandler(coin)}>
                  <img src={coin.thumb} alt={coin.name} className="w-8 h-8 rounded-full" />
                  <h4 className="text-white text-md font-medium">{coin.name}</h4>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Filters;