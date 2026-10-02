import Header from "../modules/Header.jsx";
import TableCoins from "../modules/TableCoins.jsx";

const HomePage = () => {
  return (
    <>
      <div className="max-w-3xl mx-auto mt-10">
        <Header />
        <TableCoins />
      </div>
    </>
  );
}
export default HomePage;