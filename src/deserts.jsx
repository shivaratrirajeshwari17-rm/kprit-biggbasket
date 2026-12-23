import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { addToCart, decrement, increment, removeFromCart } from "./CartSlice";
import "./deserts.css";

function Deserts() {
    const dispatch = useDispatch();
    // Use shared cart state to render the correct quantity controls.
    const cartItems = useSelector((state) => state.cart);

    // Dessert descriptions and prices used to build the product cards.
    const products = [
        {
            id: "dessert-1",
            name: "Chocolate Cake",
            price: 450,
            unit: "1 cake",
            emoji: "🍰",
            label: "Bestseller",
            description: "Rich chocolate sponge with smooth, creamy frosting.",
            rating: "4.9",
            image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
        },
        {
            id: "dessert-2",
            name: "Chocolate Brownie",
            price: 120,
            unit: "2 pieces",
            emoji: "🍫",
            label: "Fudge",
            description: "Soft, fudgy brownies baked for an intense cocoa flavour.",
            rating: "4.8",
            image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500"
        },
        {
            id: "dessert-3",
            name: "Vanilla Cupcakes",
            price: 180,
            unit: "4 pieces",
            emoji: "🧁",
            label: "Party Favourite",
            description: "Fluffy vanilla cupcakes topped with silky frosting.",
            rating: "4.7",
            image: "https://images.unsplash.com/photo-1587668178277-295251f900ce?w=500"
        },
        {
            id: "dessert-4",
            name: "Glazed Donuts",
            price: 150,
            unit: "3 pieces",
            emoji: "🍩",
            label: "Fresh",
            description: "Light donuts finished with a glossy vanilla glaze.",
            rating: "4.8",
            image: "https://images.unsplash.com/photo-1701866991174-89ae56e35cdc?w=500&auto=format&fit=crop"
        }
    ];

    const handleAddToCart = (product) => {
        // Cart changes are handled by Redux; the toast confirms the action.
        dispatch(addToCart(product));
        toast.success(`${product.name} added to cart!`);
    };

    const handleRemoveFromCart = (product) => {
        // Remove the selected dessert from the shared cart.
        dispatch(removeFromCart(product.id));
        toast.info(`${product.name} removed from cart.`);
    };

    return (
        <main className="deserts-page">
            <header className="deserts-header">
                <h1>Delicious Desserts 🍰</h1>
                <p>Sweet treats and freshly baked favourites, delivered to your home.</p>
            </header>

            <section className="deserts-products">
                <h2>Our Desserts</h2>
                <div className="deserts-container">
                    {products.map((product) => {
                        const cartItem = cartItems.find((item) => item.id === product.id);
                        const quantity = cartItem ? cartItem.quantity : 0;

                        return (
                            <article className="deserts-card" key={product.id}>
                                <div className="deserts-image">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        loading="lazy"
                                        onError={(event) => {
                                            event.currentTarget.style.display = "none";
                                        }}
                                    />
                                    <span className="deserts-label">{product.label}</span>
                                </div>
                                <div className="deserts-card-content">
                                    <div className="deserts-name-row">
                                        <h3>{product.emoji} {product.name}</h3>
                                        <span className="deserts-rating" aria-label={`Rated ${product.rating} out of 5`}>
                                            ★ {product.rating}
                                        </span>
                                    </div>
                                    <p className="deserts-description">{product.description}</p>
                                    <p className="deserts-unit">{product.unit}</p>
                                    <h4>₹{product.price}</h4>
                                </div>

                                {quantity === 0 ? (
                                    <button
                                        className="deserts-add-button"
                                        type="button"
                                        onClick={() => handleAddToCart(product)}
                                    >
                                        Add to Cart
                                    </button>
                                ) : (
                                    <>
                                        <div className="deserts-quantity-controls">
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
                                        <button
                                            className="deserts-remove-button"
                                            type="button"
                                            onClick={() => handleRemoveFromCart(product)}
                                        >
                                            Remove from Cart
                                        </button>
                                    </>
                                )}
                            </article>
                        );
                    })}
                </div>
            </section>
        </main>
    );
}

export default Deserts;
