
import React from "react";
import "./Nonveg.css";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, increment, decrement } from "./CartSlice";
import { toast } from "react-toastify";

function Nonveg() {

    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart);

    const products = [
        {
            id: "nonveg-1",
            name: "Chicken",
            price: 220,
            unit: "1 kg",
            emoji: "🍗"
        },
        {
            id: "nonveg-2",
            name: "Mutton",
            price: 750,
            unit: "1 kg",
            emoji: "🥩"
        },
        {
            id: "nonveg-3",
            name: "Fish",
            price: 180,
            unit: "1 kg",
            emoji: "🐟"
        },
        {
            id: "nonveg-4",
            name: "Eggs",
            price: 70,
            unit: "6 pieces",
            emoji: "🥚"
        }
    ];

    const handleAddToCart = (product) => {
        dispatch(addToCart(product));
        toast.success(product.name + " added to cart!");
    };

    return (
        <div className="nonveg-page">

            <header className="nonveg-header">
                <h1>Fresh Non-Veg Products 🍗</h1>
                <p>Fresh quality products delivered to your home.</p>
            </header>

            <section className="nonveg-products">

                <h2>Our Non-Veg Products</h2>

                <div className="nonveg-container">

                    {products.map((product) => {

                        const cartItem = cartItems.find(
                            (item) => item.id === product.id
                        );

                        const quantity = cartItem ? cartItem.quantity : 0;

                        return (
                            <div className="nonveg-card" key={product.id}>

                                <h3>{product.emoji} {product.name}</h3>

                                <p>{product.unit}</p>

                                <h4>₹{product.price}</h4>

                                {quantity === 0 ? (

                                    <button onClick={() => handleAddToCart(product)}>
                                        Add to Cart
                                    </button>

                                ) : (

                                    <div className="quantity-controls">

                                        <button
                                            type="button"
                                            aria-label={`Decrease ${product.name} quantity`}
                                            onClick={() => dispatch(decrement(product.id))}
                                        >
                                            -
                                        </button>

                                        <span>{quantity}</span>

                                        <button
                                            type="button"
                                            aria-label={`Increase ${product.name} quantity`}
                                            onClick={() => dispatch(increment(product.id))}
                                        >
                                            +
                                        </button>

                                    </div>

                                )}

                            </div>
                        );
                    })}

                </div>

            </section>

        </div>
    );
}

export default Nonveg;
