import React, { createContext, useState } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import "./index.css";

export const AppContext = createContext();

function AppProvider() {
  const [user, setUser] = useState(
  JSON.parse(localStorage.getItem("user"))
);
const [cart, setCart] = useState([]);

  return (
    <AppContext.Provider value={{ user, setUser, cart, setCart }}>
      <App />
    </AppContext.Provider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<AppProvider />);
