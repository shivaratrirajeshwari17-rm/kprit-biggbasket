
import React from "react";
import "./Veg.css";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, increment, decrement } from "./CartSlice";
import { toast } from "react-toastify";

function Veg() {

    const dispatch = useDispatch();
    // Read shared cart state so each product card can show its current quantity.
    const cartItems = useSelector((state) => state.cart);

    // Catalog data used to render the vegetable and fruit cards.
    const products = [
        {
            id: 1,
            name: "Tomatoes",
            price: 30,
            unit: "1 kg",
            emoji: "🍅",
            image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500"
        },
        {
            id: 2,
            name: "Potatoes",
            price: 25,
            unit: "1 kg",
            emoji: "🥔",
            image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500"
        },
        {
            id: 3,
            name: "Carrots",
            price: 40,
            unit: "1 kg",
            emoji: "🥕",
            image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500"
        },
        {
            id: 4,
            name: "Broccoli",
            price: 60,
            unit: "1 piece",
            emoji: "🥦",
            image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500"
        },
        {
            id: 5,
            name: "Onions",
            price: 35,
            unit: "1 kg",
            emoji: "🧅",
            image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=500"
        },
        {
            id: 6,
            name: "Capsicum",
            price: 45,
            unit: "1 kg",
            emoji: "🫑",
            image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500"
        },
        {
            id: 7,
            name: "Apples",
            price: 120,
            unit: "1 kg",
            emoji: "🍎",
            image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500"
        },
        {
            id: 8,
            name: "Bananas",
            price: 50,
            unit: "1 dozen",
            emoji: "🍌",
            image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500"
        }
    ];

    const handleAddToCart = (product) => {
        // Redux updates the cart; the toast confirms the action to the shopper.
        dispatch(addToCart(product));
        toast.success(product.name + " added to cart!");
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

                    {products.map((product) => {

                        const cartItem = cartItems.find(
                            (item) => item.id === product.id
                        );

                        const quantity = cartItem ? cartItem.quantity : 0;

                        return (
                            <div className="veg-card" key={product.id}>

                                <div className="veg-image">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        onError={(e) => {
                                            e.target.style.display = "none";
                                        }}
                                    />
                                </div>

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

export default Veg;
