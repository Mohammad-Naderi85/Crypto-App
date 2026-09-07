import HomePage from "./Components/Templates/HomePage.jsx";
import CryptoProvider from "./Context/CryptoProvider.jsx";

const App = () => {
  return (
    <CryptoProvider>
      <HomePage />
    </CryptoProvider>
  );
};

export default App;