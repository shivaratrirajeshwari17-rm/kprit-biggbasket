
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./CartSlice";
import "./Cart.css";

function Cart() {

    const cartItems = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    return (
        <main className="cart-page">
            <header className="cart-header">
                <h1>My Cart 🛒</h1>
                <p>Your selected fresh products</p>
            </header>

            {cartItems.length === 0 ? (
                <section className="empty-cart">
                    <h2>Your cart is empty</h2>
                    <p>Add your favourite products to your cart.</p>
                </section>
            ) : (
                <>
                    <section className="cart-products" aria-label="Cart items">
                        <div className="cart-container">
                            {cartItems.map((item) => (
                                <article className="cart-item" key={item.id}>
                                    <div className="cart-item-details">
                                        <h2>{item.emoji} {item.name}</h2>
                                        <p>₹{item.price} per {item.unit}</p>
                                    </div>

                                    <div className="cart-item-actions">
                                        <div className="cart-quantity-controls">
                                            <button
                                                type="button"
                                                aria-label={`Decrease ${item.name} quantity`}
                                                onClick={() => dispatch(decrement(item.id))}
                                            >
                                                -
                                            </button>
                                            <span>{item.quantity}</span>
                                            <button
                                                type="button"
                                                aria-label={`Increase ${item.name} quantity`}
                                                onClick={() => dispatch(increment(item.id))}
                                            >
                                                +
                                            </button>
                                        </div>
                                        <p className="cart-item-total">
                                            ₹{item.price * item.quantity}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>

                    <h2 className="cart-grand-total">
                        Grand Total: ₹
                        {cartItems.reduce(
                            (total, item) => total + item.price * item.quantity,
                            0
                        )}
                    </h2>
                </>
            )}
        </main>
    );
}

export default Cart;
