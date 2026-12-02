
import { useState } from "react";
import { Link } from "react-router-dom";

function Checkout() {
  const [cartItems, setCartItems] = useState(() => {
    return JSON.parse(localStorage.getItem("cybermart-cart")) || [];
  });

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    payment: "Cash on Delivery"
  });

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newOrderId = "CM" + Date.now().toString().slice(-8);

    setOrderId(newOrderId);
    localStorage.removeItem("cybermart-cart");
    setCartItems([]);
    setOrderPlaced(true);
  }

  if (orderPlaced) {
    return (
      <main className="checkout-page">
        <div className="checkout-success">
          <div className="success-icon">✓</div>
          <span className="checkout-tag">CYBERMART ORDER</span>
          <h1>Order Placed Successfully!</h1>
          <p>
            Thank you for shopping with CyberMart.
            Your demo order has been confirmed.
          </p>

          <div className="order-id">
            <span>Order Reference</span>
            <strong>{orderId}</strong>
          </div>

          <Link to="/products" className="checkout-submit">
            Continue Shopping →
          </Link>

          <p className="demo-note">
            This is a demonstration checkout. No actual payment
            or backend order processing has taken place.
          </p>
        </div>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main className="checkout-page">
        <div className="checkout-empty">
          <div className="success-icon">🛒</div>
          <h1>Your cart is empty</h1>
          <p>Add some products before proceeding to checkout.</p>
          <Link to="/products" className="checkout-submit">
            Explore Products →
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-heading">
        <span className="checkout-tag">CYBERMART SECURE CHECKOUT</span>
        <h1>Complete Your Order</h1>
        <p>Just a few details before your cybersecurity essentials are yours.</p>
      </div>

      <form className="checkout-layout" onSubmit={handleSubmit}>
        <section className="checkout-form">
          <div className="checkout-card">
            <h2>01. Customer Details</h2>

            <div className="checkout-field">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="checkout-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="example@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="checkout-field">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="10-digit mobile number"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                maxLength="10"
                required
              />
            </div>
          </div>

          <div className="checkout-card">
            <h2>02. Delivery Address</h2>

            <div className="checkout-field">
              <label>Full Address</label>
              <textarea
                name="address"
                placeholder="House number, street, area..."
                value={formData.address}
                onChange={handleChange}
                rows="3"
                required
              />
            </div>

            <div className="checkout-two-columns">
              <div className="checkout-field">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  placeholder="Your city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="checkout-field">
                <label>PIN Code</label>
                <input
                  type="text"
                  name="pincode"
                  placeholder="6-digit PIN"
                  value={formData.pincode}
                  onChange={handleChange}
                  pattern="[0-9]{6}"
                  maxLength="6"
                  required
                />
              </div>
            </div>
          </div>

          <div className="checkout-card">
            <h2>03. Payment Method</h2>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="Cash on Delivery"
                checked={formData.payment === "Cash on Delivery"}
                onChange={handleChange}
              />
              <span>
                <strong>Cash on Delivery</strong>
                <small>Pay when your order arrives</small>
              </span>
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="UPI (Demo)"
                checked={formData.payment === "UPI (Demo)"}
                onChange={handleChange}
              />
              <span>
                <strong>UPI</strong>
                <small>Demo selection only — no actual payment</small>
              </span>
            </label>
          </div>
        </section>

        <aside className="checkout-summary">
          <span className="checkout-tag">YOUR ORDER</span>
          <h2>Order Summary</h2>

          <div className="checkout-products">
            {cartItems.map((item) => (
              <div className="checkout-product" key={item.id}>
                <div className="checkout-product-icon">
                  {item.icon || "🛡️"}
                </div>

                <div className="checkout-product-info">
                  <strong>{item.name}</strong>
                  <span>Quantity: {item.quantity}</span>
                </div>

                <strong>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>
              </div>
            ))}
          </div>

          <div className="checkout-price-row">
            <span>Total Items</span>
            <strong>{totalItems}</strong>
          </div>

          <div className="checkout-price-row">
            <span>Subtotal</span>
            <strong>₹{totalPrice.toLocaleString("en-IN")}</strong>
          </div>

          <div className="checkout-price-row">
            <span>Delivery</span>
            <strong className="checkout-free">FREE</strong>
          </div>

          <div className="checkout-total">
            <span>Total Amount</span>
            <strong>₹{totalPrice.toLocaleString("en-IN")}</strong>
          </div>

          <button type="submit" className="checkout-submit">
            Place Order →
          </button>

          <p className="checkout-security">
            🔒 Your details are used for this demo checkout only.
          </p>

          <Link to="/cart" className="back-to-cart">
            ← Return to Cart
          </Link>
        </aside>
      </form>
    </main>
  );
}

export default Checkout;
