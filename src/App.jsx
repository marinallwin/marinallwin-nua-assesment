import Navbar from "./components/Navbar/Navbar";
import CartDrawer from "./components/CartDrawer/CartDrawer";

import AppRoutes from "./routes";

function App() {
  return (
    <>
      <Navbar />

      <CartDrawer />

      <AppRoutes />
    </>
  );
}

export default App;