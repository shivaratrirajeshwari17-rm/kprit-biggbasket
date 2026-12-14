
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./CartSlice";
import "./Cart.css";

function Cart() {

    const cartItems = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    return (
        <div className="cart-page">

            <h1>My Cart 🛒</h1>

            {cartItems.map((item) => (

                <div className="cart-item" key={item.id}>

                    <h3>{item.emoji} {item.name}</h3>

                    <p>Price: ₹{item.price}</p>

                    <button
                        onClick={() => dispatch(decrement(item.id))}
                    >
                        -
                    </button>

                    <span> {item.quantity} </span>

                    <button
                        onClick={() => dispatch(increment(item.id))}
                    >
                        +
                    </button>

                    <p>
                        Total: ₹{item.price * item.quantity}
                    </p>

                </div>

            ))}

            <h2>
                Grand Total: ₹
                {cartItems.reduce(
                    (total, item) =>
                        total + item.price * item.quantity,
                    0
                )}
            </h2>

        </div>
    );
}

export default Cart;
