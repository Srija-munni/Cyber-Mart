
import { useState } from "react";
import { Link } from "react-router-dom";

function Cart() {
  const [cartItems, setCartItems] = useState(() => {
    return JSON.parse(localStorage.getItem("cybermart-cart")) || [];
  });

  function updateCart(updatedItems) {
    setCartItems(updatedItems);
    localStorage.setItem("cybermart-cart", JSON.stringify(updatedItems));
  }

  function increaseQuantity(id) {
    const updatedItems = cartItems.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    updateCart(updatedItems);
  }

  function decreaseQuantity(id) {
    const updatedItems = cartItems
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    updateCart(updatedItems);
  }

  function removeItem(id) {
    const updatedItems = cartItems.filter((item) => item.id !== id);
    updateCart(updatedItems);
  }

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <main className="cart-page">
      <div className="cart-heading">
        <span className="cart-tag">YOUR CYBERMART</span>
        <h1>Your Shopping Cart</h1>
        <p>Your cybersecurity essentials, all in one place.</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <div className="cart-icon">🛒</div>
          <h2>Your cart is waiting!</h2>
          <p>
            Looks like you haven't added any cybersecurity
            products yet. Explore our collection and find
            the right tools for your security setup.
          </p>
          <Link to="/products" className="shop-button">
            Explore Products →
          </Link>
        </div>
      ) : (
        <section className="cart-content">
          <div className="cart-items">
            <div className="cart-list-heading">
              <h2>Selected Products</h2>
              <span>{totalItems} items</span>
            </div>

            {cartItems.map((item) => (
              <article className="cart-item" key={item.id}>
                <div className="cart-product-icon">
                  {item.icon}
                </div>

                <div className="cart-product-info">
                  <span>{item.category}</span>
                  <h3>{item.name}</h3>
                  <strong>
                    ₹{item.price.toLocaleString("en-IN")}
                  </strong>
                </div>

                <div className="cart-quantity">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    aria-label={`Decrease ${item.name} quantity`}
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQuantity(item.id)}
                    aria-label={`Increase ${item.name} quantity`}
                  >
                    +
                  </button>
                </div>

                <div className="cart-item-total">
                  <strong>
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </strong>

                  <button
                    className="remove-item"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}

            <Link to="/products" className="continue-shopping">
              ← Continue Shopping
            </Link>
          </div>

          <aside className="cart-summary">
            <span className="cart-tag">ORDER SUMMARY</span>
            <h2>Cart Total</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <strong>{totalItems}</strong>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>₹{totalPrice.toLocaleString("en-IN")}</strong>
            </div>

            <div className="summary-row">
              <span>Delivery</span>
              <strong className="free-delivery">FREE</strong>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">
              <span>Total Amount</span>
              <strong>₹{totalPrice.toLocaleString("en-IN")}</strong>
            </div>

            <Link to="/checkout" className="checkout-button">
              Proceed to Checkout →
            </Link>

            <p className="secure-note">
              🔒 Your shopping experience matters to us.
            </p>
          </aside>
        </section>
      )}

      <div className="cart-note">
        <span>🛡️</span>
        <p>Shop smart. Stay secure. Stay protected.</p>
      </div>
    </main>
  );
}

export default Cart;
