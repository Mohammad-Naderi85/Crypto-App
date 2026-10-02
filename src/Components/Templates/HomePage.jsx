import Header from "../modules/Header.jsx";
import TableCoins from "../modules/TableCoins.jsx";

const HomePage = () => {
  return (
    <>
      <div className="max-w-5xl mx-auto mt-10 px-4">
        <Header />
        <TableCoins />
      </div>
    </>
  );
}
export default HomePage;