import { useContext } from "react";
import { AppContext } from "../main";
import "../App.css";

const PRODUCTS = [
  {
    id: 1,
    name: "Hydrating Face Serum",
    price: 799,
    img: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Vitamin C Cream",
    price: 999,
    img: "https://images.unsplash.com/photo-1615397349754-cfa2066a298e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Gentle Cleanser",
    price: 599,
    img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
  },
];

function Products() {
  const { cart, setCart } = useContext(AppContext);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  return (
    <div className="page">

      {/* HERO SECTION */}
      <div className="hero">
        <div className="hero-overlay">
          <h1>Radiant Skin Starts Here ✨</h1>

          <p>
            Clean, cruelty-free skincare for your glow-up.
          </p>

          <button className="hero-btn">
            Shop Now
          </button>
        </div>
      </div>

      {/* PRODUCTS */}
      <section className="products" id="products">
        <h2>Best Sellers</h2>

        <div className="product-grid">
          {PRODUCTS.map((p) => (
            <div className="product-card" key={p.id}>

              <img src={p.img} alt={p.name} />

              <div className="product-info">
                <h3>{p.name}</h3>

                <p className="price">
                  ₹{p.price}
                </p>

                <button
                  className="add-btn"
                  onClick={() => addToCart(p)}
                >
                  Add to Cart
                </button>

              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Products;
