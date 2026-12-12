
import React from "react";
import { useSelector } from "react-redux";
import "./Cart.css";

function Cart() {

  const cartItems = useSelector(state => state.cart);

  return (
    <div className="cart-page">

      <div className="cart-header">
        <h1>My Cart 🛒</h1>
        <p>Your selected fresh products</p>
      </div>

      <section className="cart-products">

        {cartItems.length === 0 ? (

          <div className="empty-cart">
            <h2>🛒 Your Cart is Empty!</h2>
            <p>Add your favourite products to your cart.</p>
          </div>

        ) : (

          <div className="cart-container">

            {cartItems.map((item, index) => (

              <div className="cart-card" key={index}>

                <div className="cart-image">
                  {item.emoji}
                </div>

                <h3>{item.name}</h3>

                <p>{item.unit}</p>

                <h4>₹{item.price}</h4>

                <p className="cart-quantity">
                  Quantity: {item.quantity}
                </p>

              </div>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}

export default Cart;
