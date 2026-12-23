
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import QRCode from "react-qr-code";
import { increment, decrement } from "./CartSlice";
import "./Cart.css";

function Cart() {

    // Cart contents are shared Redux state and can be changed from this page.
    const cartItems = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    // Calculate the payable total from each item's price and selected quantity.
    const finalAmount = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <main className="cart-page">
            <header className="cart-header">
                <h1>My Cart 🛒</h1>
                <p>Your selected fresh products</p>
            </header>

            {/* Show an empty-state message until the shopper adds a product. */}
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
                        {finalAmount.toFixed(2)}
                    </h2>

                    {/* Encode the current total and currency in the payment QR. */}
                    <section className="upi-payment">
                        <h3>Scan UPI QR to Pay ₹{finalAmount.toFixed(2)}</h3>
                        <div className="upi-qr-code">
                            <QRCode
                                value={`upi://pay?pa=9618117977@ybl&pn=BiggBasketStore&am=${finalAmount.toFixed(2)}&cu=INR`}
                                size={180}
                            />
                        </div>
                        <p>UPI ID: merchant@upi</p>
                    </section>
                </>
            )}
        </main>
    );
}

export default Cart;
