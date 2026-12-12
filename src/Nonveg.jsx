
import React from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { addToCart } from "./CartSlice";
import "./Nonveg.css";

function Nonveg() {
  const dispatch = useDispatch();

  const products = [
    {
      id: 1,
      name: "Chicken",
      price: 220,
      unit: "1 kg",
      emoji: "🍗",
      image:
        "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=500"
    },
    {
      id: 2,
      name: "Chicken Breast",
      price: 280,
      unit: "1 kg",
      emoji: "🍖",
      image:
        "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
    },
    {
      id: 3,
      name: "Mutton",
      price: 750,
      unit: "1 kg",
      emoji: "🥩",
      image:
        "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500"
    },
    {
      id: 4,
      name: "Fish",
      price: 250,
      unit: "1 kg",
      emoji: "🐟",
      image:
        "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500"
    },
    {
      id: 5,
      name: "Prawns",
      price: 400,
      unit: "1 kg",
      emoji: "🦐",
      image:
        "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500"
    },
    {
      id: 6,
      name: "Crab",
      price: 350,
      unit: "1 kg",
      emoji: "🦀",
      image:
        "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500"
    },
    {
      id: 7,
      name: "Eggs",
      price: 70,
      unit: "1 dozen",
      emoji: "🥚",
      image:
        "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500"
    },
    {
      id: 8,
      name: "Salmon",
      price: 650,
      unit: "500 g",
      emoji: "🐠",
      image:
        "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500"
    }
  ];

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    toast.success(
      `${product.emoji} ${product.name} (${product.unit}) added to cart!`
    );
  };

  return (
    <div className="nonveg-page">

      <header className="nonveg-header">
        <h1>Fresh Non-Veg Products 🍗</h1>
        <p>
          Fresh quality meat and seafood delivered to your doorstep.
        </p>
      </header>

      <section className="nonveg-products">

        <h2>Our Non-Veg Collection</h2>

        <div className="nonveg-container">

          {products.map((product) => (

            <div className="nonveg-card" key={product.id}>

              <div className="nonveg-image">
                <img
                  src={product.image}
                  alt={product.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>

              <h3>{product.name}</h3>

              <p>{product.unit}</p>

              <h4>₹{product.price}</h4>

              <button
                onClick={() => handleAddToCart(product)}
              >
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
