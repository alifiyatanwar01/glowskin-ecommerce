import { useContext, useState } from "react";
import { AppContext } from "../main";

function Orders() {
  const { cart, setCart } = useContext(AppContext);

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;

  const placeOrder = () => {
    const order = {
      items: cart,
      total,
      date: new Date().toLocaleString(),
      address,
      phone,
    };

    const history = JSON.parse(localStorage.getItem("orders")) || [];
    history.push(order);
    localStorage.setItem("orders", JSON.stringify(history));

    setCart([]);
    alert("Order placed successfully!");
  };

  if (cart.length === 0) {
    return (
      <div className="page center">
        <h2>No items to checkout</h2>
      </div>
    );
  }

  return (
    <div className="page checkout">
      <div className="checkout-left">
        <h2>Delivery Details</h2>

        <input
          placeholder="Mobile Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <textarea
          placeholder="Delivery Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </div>

      <div className="checkout-right">
        <h2>Your Order</h2>

        {cart.map((item, i) => (
          <div className="checkout-item" key={i}>
            <span>
              {item.name} × {item.qty}
            </span>
            <strong>₹{item.price * item.qty}</strong>
          </div>
        ))}

        <hr />

        <p>Subtotal: ₹{subtotal}</p>
        <p>GST (5%): ₹{gst}</p>
        <h3>Total: ₹{total}</h3>

        <button className="place-btn" onClick={placeOrder}>
          Place Order
        </button>
      </div>
    </div>
  );
}

export default Orders;





