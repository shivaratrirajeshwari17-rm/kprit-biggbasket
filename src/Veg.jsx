
import React from "react";
import "./Veg.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast } from "react-toastify";

function Veg() {

  const dispatch = useDispatch();

  const products = [
    { name: "Tomatoes", price: 30, unit: "1 kg", emoji: "🍅" },
    { name: "Potatoes", price: 25, unit: "1 kg", emoji: "🥔" },
    { name: "Carrots", price: 40, unit: "1 kg", emoji: "🥕" },
    { name: "Broccoli", price: 60, unit: "1 piece", emoji: "🥦" },
    { name: "Onions", price: 35, unit: "1 kg", emoji: "🧅" },
    { name: "Capsicum", price: 45, unit: "1 kg", emoji: "🫑" },
    { name: "Apples", price: 120, unit: "1 kg", emoji: "🍎" },
    { name: "Bananas", price: 50, unit: "1 dozen", emoji: "🍌" }
  ];

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="veg-page">

      <header className="veg-header">
        <h1>Fresh Vegetables & Fruits 🥬</h1>
        <p>Fresh from the farm, delivered to your home.</p>
      </header>

      <section className="veg-products">

        <h2>Our Fresh Products</h2>

        <div className="veg-container">

          {products.map((product, index) => (

            <div className="veg-card" key={index}>

              <div className="veg-image">
                {product.emoji}
              </div>

              <h3>{product.name}</h3>

              <p>{product.unit}</p>

              <h4>₹{product.price}</h4>

              <button onClick={() => handleAddToCart(product)}>
                Add to Cart
              </button>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

export default Veg;
