import { useSelector } from "react-redux";

function Cart() {

  const cartItems = useSelector(state => state.cart);

  return (
    <div>
      <h2>My Cart</h2>

      {cartItems.map((item, index) => (
        <div key={index}>
          <h3>{item.emoji} {item.name}</h3>
          <p>Price: ₹{item.price}</p>
          <p>Quantity: {item.quantity}</p>
          <h3>Total: ₹{item.price * item.quantity}</h3>
        </div>
      ))}
    </div>
  );
}

export default Cart;