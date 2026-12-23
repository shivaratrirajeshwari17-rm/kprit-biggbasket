import React from "react";
import "./IceCream.css";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, increment, decrement } from "./CartSlice";
import { toast } from "react-toastify";

function IceCream() {

    const dispatch = useDispatch();
    // Shared Redux state keeps quantities consistent across category pages.
    const cartItems = useSelector((state) => state.cart);

    // Ice cream catalog rendered by the product-card list below.
    const products = [
        {
            id: 101,
            name: "Vanilla Ice Cream",
            price: 80,
            unit: "1 scoop",
            emoji: "🍦",
            image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?w=800&auto=format&fit=crop&q=85"
        },
        {
            id: 102,
            name: "Chocolate Ice Cream",
            price: 100,
            unit: "1 scoop",
            emoji: "🍫",
            image: "https://images.unsplash.com/photo-1538052781680-e65fb24b2f7f?w=800&auto=format&fit=crop&q=85"
        },
        {
            id: 103,
            name: "Strawberry Ice Cream",
            price: 90,
            unit: "1 scoop",
            emoji: "🍓",
            image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=800&auto=format&fit=crop&q=85"
        },
        {
            id: 104,
            name: "Butterscotch Ice Cream",
            price: 110,
            unit: "1 scoop",
            emoji: "🍨",
            image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&auto=format&fit=crop&q=85"
        },
        {
            id: 105,
            name: "Mango Ice Cream",
            price: 90,
            unit: "1 scoop",
            emoji: "🥭",
            image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=800&auto=format&fit=crop&q=85"
        },
        {
            id: 106,
            name: "Black Currant",
            price: 120,
            unit: "1 scoop",
            emoji: "🫐",
            image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=800&auto=format&fit=crop&q=85"
        },
        {
            id: 107,
            name: "Cookies & Cream",
            price: 130,
            unit: "1 scoop",
            emoji: "🍪",
            image: "https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?w=800&auto=format&fit=crop&q=85"
        },
        {
            id: 108,
            name: "Pista Ice Cream",
            price: 120,
            unit: "1 scoop",
            emoji: "💚",
            image: "https://images.unsplash.com/photo-1534706936160-d5ee67737249?w=800&auto=format&fit=crop&q=85"
        }
    ];

    const handleAddToCart = (product) => {
        // Add one unit and show a confirmation toast.
        dispatch(addToCart(product));
        toast.success(product.name + " added to cart!");
    };

    return (
        <div className="icecream-page">

            <header className="icecream-header">
                <h1>Delicious Ice Creams 🍦</h1>
                <p>Enjoy every scoop of happiness!</p>
            </header>

            <section className="icecream-products">

                <h2>Our Ice Cream Flavours</h2>

                <div className="icecream-container">

                    {products.map((product) => {

                        const cartItem = cartItems.find(
                            (item) => item.id === product.id
                        );

                        const quantity = cartItem ? cartItem.quantity : 0;

                        return (
                            <div className="icecream-card" key={product.id}>

                                <div className="icecream-image">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        loading="lazy"
                                        onError={(event) => {
                                            event.currentTarget.style.display = "none";
                                        }}
                                    />
                                </div>

                                <h3>{product.emoji} {product.name}</h3>

                                <p>{product.unit}</p>

                                <h4>₹{product.price}</h4>

                                {quantity === 0 ? (

                                    <button
                                        className="icecream-add-button"
                                        onClick={() => handleAddToCart(product)}
                                    >
                                        Add to Cart
                                    </button>

                                ) : (

                                    <div className="icecream-quantity-controls">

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

export default IceCream;
