import { Link } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../main";
import "../App.css";

function Navbar() {
  const { cart } = useContext(AppContext);

  const totalItems = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        ✨ GlowSkin
      </Link>

      <div className="nav-links">

        <Link to="/">Shop</Link>

        <Link to="/orders">Orders</Link>

        <Link to="/login">Login</Link>

        <Link to="/cart" className="cart-icon">
          🛒

          {totalItems > 0 && (
            <span className="cart-count">
              {totalItems}
            </span>
          )}
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;