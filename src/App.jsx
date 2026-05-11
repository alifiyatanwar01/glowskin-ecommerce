import { BrowserRouter, Routes, Route } from "react-router-dom";
import { createContext, useState } from "react";

import Navbar from "./components/Navbar";
import Products from "./components/Products";
import Cart from "./components/Cart";
import Login from "./components/Login";
import Checkout from "./components/Checkout";

export const AppContext = createContext();

function App() {
  const [cart, setCart] = useState([]);

  return (
    <AppContext.Provider value={{ cart, setCart }}>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </BrowserRouter>
    </AppContext.Provider>
  );
}

export default App;
