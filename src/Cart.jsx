
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import QRCode from "react-qr-code";
import { increment, decrement } from "./CartSlice.js";
import { applyCupon, resetCoupon } from "./couponSlice.js";
import emailjs from "@emailjs/browser";
import "./Cart.css";

function Cart() {
  const cartItems = useSelector((state) => state.cart);

  const { code, discount, applied, message } = useSelector(
    (globalState) => globalState.cuponDetails
  );

  const dispatch = useDispatch();

  // Coupon input
  const [cupon, setCupon] = useState("");

  // Customer email
  const [customerEmail, setCustomerEmail] = useState("");
  const [loading, setLoading] = useState(false);

  // Calculate product total
  const productTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Billing charges
  const shipping = 50;
  const tax = 100;

  // Coupon calculations
  const couponDiscountAmount = (productTotal * discount) / 100;

  const finalAmountAfterCoupon =
    productTotal - couponDiscountAmount;

  const taxAmount = tax;

  const netAmount =
    finalAmountAfterCoupon + shipping + taxAmount;

  // Apply coupon
  const handleApplyCoupon = () => {
    if (!cupon.trim()) {
      alert("Please enter a coupon code");
      return;
    }

    dispatch(applyCupon(cupon));
  };

  // Remove coupon
  const handleRemoveCoupon = () => {
    dispatch(resetCoupon());
    setCupon("");
  };

  // Checkout function
  const handleCheckout = () => {
    if (!customerEmail.trim()) {
      alert("Please enter your email");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
      alert("Please enter a valid email address");
      return;
    }

    if (cartItems.length === 0) {
      alert("Your cart is empty");
      return;
    }

    if (loading) return;

    setLoading(true);

    // EmailJS template parameters
    const templateParams = {
      order_id: "ORDER123",
      name: "Customer",
      email: customerEmail.trim(),
      to_email: customerEmail.trim(),

      orders: cartItems.map((item) => ({
        name: item.name,
        price: (item.price * item.quantity).toFixed(2),
        units: item.quantity,
      })),

      cost: {
        subtotal: productTotal.toFixed(2),
        couponDiscount: couponDiscountAmount.toFixed(2),
        shipping: shipping.toFixed(2),
        tax: taxAmount.toFixed(2),
        total: netAmount.toFixed(2),
      },
    };

    // Send confirmation email
    emailjs
      .send(
        "service_eztmmky",
        "template_w7okm0s",
        templateParams,
        "0IeYlW7kh0Rtf0Z60"
      )
      .then((response) => {
        console.log("Email sent:", response.status);
        alert("Order confirmation email sent successfully!");
      })
      .catch((error) => {
        console.error("Email error:", error);
        alert("Email sending failed! Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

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

          {/* Cart products */}
          <section className="cart-products" aria-label="Cart items">
            <div className="cart-container">

              {cartItems.map((item) => (
                <article className="cart-item" key={item.id}>

                  <div className="cart-item-details">
                    <h2>
                      {item.emoji} {item.name}
                    </h2>

                    <p>
                      ₹{item.price} per {item.unit}
                    </p>
                  </div>

                  <div className="cart-item-actions">

                    <div className="cart-quantity-controls">
                      <button
                        type="button"
                        onClick={() => dispatch(decrement(item.id))}
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        onClick={() => dispatch(increment(item.id))}
                      >
                        +
                      </button>
                    </div>

                    <p className="cart-item-total">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </p>

                  </div>
                </article>
              ))}

            </div>
          </section>

          {/* Coupon section */}
          <section className="coupon-section">

            <input
              type="text"
              placeholder="Enter coupon"
              value={cupon}
              onChange={(e) => setCupon(e.target.value)}
              disabled={applied}
            />

            {!applied ? (
              <button
                type="button"
                onClick={handleApplyCoupon}
              >
                Apply Coupon
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRemoveCoupon}
              >
                Remove Coupon
              </button>
            )}

            {message && (
              <h3 style={{ color: applied ? "green" : "red" }}>
                {message}
              </h3>
            )}

          </section>

          {/* Coupon details */}
          {applied && (
            <div className="coupon-details">

              <h2>Coupon Code: {code}</h2>

              <h2>Coupon Discount: {discount}%</h2>

              <h2>
                Coupon Discount Amount:
                ₹{couponDiscountAmount.toFixed(2)}
              </h2>

              <h2>
                Final Amount After Coupon:
                ₹{finalAmountAfterCoupon.toFixed(2)}
              </h2>

            </div>
          )}

          {/* Billing details */}
          <section className="cart-bill">

            <h3>Bill Details</h3>

            <p>
              Product Total: ₹{productTotal.toFixed(2)}
            </p>

            {applied && (
              <p>
                Coupon Discount:
                -₹{couponDiscountAmount.toFixed(2)}
              </p>
            )}

            <p>
              Shipping Charges: ₹{shipping.toFixed(2)}
            </p>

            <p>
              Tax: ₹{taxAmount.toFixed(2)}
            </p>

            <h2 className="cart-grand-total">
              Grand Total: ₹{netAmount.toFixed(2)}
            </h2>

          </section>

          {/* UPI Payment QR */}
          <section className="upi-payment">

            <h3>
              Scan UPI QR to Pay ₹{netAmount.toFixed(2)}
            </h3>

            <div className="upi-qr-code">

              <QRCode
                value={`upi://pay?pa=9618117977@ybl&pn=BiggBasketStore&am=${netAmount.toFixed(2)}&cu=INR`}
                size={180}
              />

            </div>

            <p>UPI ID: 9618117977@ybl</p>

          </section>

          {/* Customer Email */}
          <div className="customer-email">

            <label htmlFor="customerEmail">
              📧 Enter your Gmail to receive order confirmation
            </label>

            <input
              id="customerEmail"
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="you@example.com"
            />

          </div>

          {/* Checkout */}
          <button
            type="button"
            onClick={handleCheckout}
            disabled={loading}
          >
            {loading
              ? "Sending Email..."
              : "✅ Checkout & Send Email"}
          </button>

        </>
      )}

    </main>
  );
}

export default Cart;
