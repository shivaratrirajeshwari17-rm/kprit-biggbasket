import React from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
// Adjust the action name if yours is named differently in CartSlice.js (e.g., addItem, addToCart)
import { addToCart } from "./CartSlice";
import "./Nonveg.css";

function Nonveg() {
  const dispatch = useDispatch();

  const products = [
    { name: "Chicken", price: 220, unit: "1 kg", emoji: "🍗" },
    { name: "Chicken Breast", price: 280, unit: "1 kg", emoji: "🍖" },
    { name: "Mutton", price: 750, unit: "1 kg", emoji: "🥩" },
    { name: "Fish", price: 250, unit: "1 kg", emoji: "🐟" },
    { name: "Prawns", price: 400, unit: "1 kg", emoji: "🦐" },
    { name: "Crab", price: 350, unit: "1 kg", emoji: "🦀" },
    { name: "Eggs", price: 70, unit: "1 dozen", emoji: "🥚" },
    { name: "Salmon", price: 650, unit: "500 g", emoji: "🐠" }
  ];

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    toast.success(`${product.emoji} ${product.name} (${product.unit}) added to cart!`);
  };

  return (
    <div className="nonveg-page">
      <header className="nonveg-header">
        <h1>Fresh Non-Veg Products 🍗</h1>
        <p>Fresh quality meat and seafood delivered to your doorstep.</p>
      </header>

      <section className="nonveg-products">
        <h2>Our Non-Veg Collection</h2>

        <div className="nonveg-container">
          {products.map((product, index) => (
            <div className="nonveg-card" key={index}>
              <div className="nonveg-image">{product.emoji}</div>
              <h3>{product.name}</h3>
              <p>{product.unit}</p>
              <h4>₹{product.price}</h4>

              <button onClick={() => handleAddToCart(product)}>
                Add to Cart +
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Nonveg;