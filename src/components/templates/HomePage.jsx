import { useContext } from "react";
import ChartModal from "../modules/ChartModal.jsx";
import Header from "../modules/Header.jsx";
import TableCoins from "../modules/TableCoins.jsx";
import { CryptoContext } from "../../context/CryptoProvider.jsx";



const HomePage = () => {
  const { chart } = useContext(CryptoContext);
  return (
    <>
      <div className="max-w-5xl mx-auto mt-10 px-4 min-h-screen">
        <Header />
        <TableCoins />
        {chart && <ChartModal />}
     </div>
    </>
  );
}
export default HomePage;