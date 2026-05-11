import { useContext } from "react";
import { AppContext } from "../App";
import "../App.css";

function Checkout() {
  const { cart } = useContext(AppContext);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <h2>Checkout</h2>

        <form className="checkout-form">
          <input type="text" placeholder="Full Name" />
          <input type="text" placeholder="Phone Number" />
          <textarea placeholder="Delivery Address"></textarea>

          <div className="payment-box">
            <h3>Payment Method</h3>

            <label>
              <input type="radio" name="payment" />
              Cash on Delivery
            </label>

            <label>
              <input type="radio" name="payment" />
              UPI
            </label>

            <label>
              <input type="radio" name="payment" />
              Card Payment
            </label>
          </div>

          <div className="checkout-summary">
            <p>Subtotal: ₹{subtotal}</p>
            <p>GST (5%): ₹{gst}</p>

            <h3>Total: ₹{total}</h3>
          </div>

          <button type="submit" className="place-order-btn">
            Place Order
          </button>
        </form>
      </div>
    </div>
  );
}

export default Checkout;