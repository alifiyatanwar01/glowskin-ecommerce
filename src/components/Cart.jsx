import { useContext } from "react";
import { AppContext } from "../main";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Cart() {
  const { cart, setCart } = useContext(AppContext);
  const navigate = useNavigate();

  // ➕ Increase quantity
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  // ➖ Decrease quantity (min 1)
  const decreaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };

  // ❌ Remove item
  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // 💰 Price calculations
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;

  if (cart.length === 0) {
    return <h2 className="empty-cart">Your cart is empty 🛒</h2>;
  }

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.img} alt={item.name} />

          <div className="cart-info">
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>

            <div className="qty-controls">
              <button
                className="qty-btn"
                onClick={() => decreaseQty(item.id)}
                disabled={item.qty === 1}
              >
                -
              </button>

              <span className="qty-count">{item.qty}</span>

              <button
                className="qty-btn"
                onClick={() => increaseQty(item.id)}
              >
                +
              </button>
            </div>
          </div>

          <div className="cart-right">
            <p className="item-total">
              ₹{item.price * item.qty}
            </p>
            <button
              className="remove-btn"
              onClick={() => removeItem(item.id)}
            >
              ✕
            </button>
          </div>
        </div>
      ))}

      {/* PRICE SUMMARY */}
      <div className="price-summary">
        <h3>Price Summary</h3>
        <p>Subtotal: ₹{subtotal}</p>
        <p>GST (5%): ₹{gst}</p>
        <h2>Total: ₹{total}</h2>

        <button
          className="checkout-btn"
          onClick={() => navigate("/checkout")}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;