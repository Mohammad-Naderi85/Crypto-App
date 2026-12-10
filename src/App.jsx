import HomePage from "./components/templates/HomePage.jsx";
import CryptoProvider from "./context/CryptoProvider.jsx";

const App = () => {
  return (
    <CryptoProvider>
      <HomePage />
    </CryptoProvider>
  );
};

export default App;