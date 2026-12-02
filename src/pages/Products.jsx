
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Cyber Security Key",
    category: "Hardware",
    price: 1499,
    icon: "🔐",
    description: "A secure hardware key for protecting your digital accounts.",
    tag: "POPULAR",
  },
  {
    id: 2,
    name: "Network Security Toolkit",
    category: "Tools",
    price: 2499,
    icon: "🛡️",
    description: "Essential tools for network monitoring and protection.",
    tag: "BEST SELLER",
  },
  {
    id: 3,
    name: "Encrypted USB Drive",
    category: "Hardware",
    price: 999,
    icon: "💾",
    description: "Keep your important files protected with encryption.",
    tag: "SECURE",
  },
  {
    id: 4,
    name: "VPN Protection",
    category: "Software",
    price: 799,
    icon: "🌐",
    description: "Protect your online privacy with secure browsing.",
    tag: "PRIVACY",
  },
  {
    id: 5,
    name: "Password Manager",
    category: "Software",
    price: 599,
    icon: "🔑",
    description: "Manage and protect your passwords in one place.",
    tag: "ESSENTIAL",
  },
  {
    id: 6,
    name: "Wireless Network Adapter",
    category: "Hardware",
    price: 1899,
    icon: "📡",
    description: "A networking accessory for security testing labs.",
    tag: "FEATURED",
  },
];

const categories = ["All", "Hardware", "Software", "Tools"];

function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  function addToCart(product) {
    const cart = JSON.parse(localStorage.getItem("cybermart-cart")) || [];

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cybermart-cart", JSON.stringify(cart));

    alert(`${product.name} added to your cart!`);
  }

  return (
    <main className="products-page">

      {/* HEADER */}
      <section className="products-header">
        <span className="products-label">
          ✦ CYBERMART SECURITY STORE
        </span>

        <h1>
          Explore Our <span>Products.</span>
        </h1>

        <p>
          Discover powerful tools and smart solutions
          designed to protect your digital world.
        </p>

        <div className="product-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search security products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      {/* CATEGORY FILTER */}
      <section className="product-categories">
        {categories.map((category) => (
          <button
            key={category}
            className={
              selectedCategory === category
                ? "category-btn active-category"
                : "category-btn"
            }
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </section>

      {/* PRODUCT COUNT */}
      <div className="products-info">
        <h2>Security Essentials</h2>
        <span>{filteredProducts.length} Products Available</span>
      </div>

      {/* PRODUCT GRID */}
      <section className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>

              <div className="product-image">
                <span className="product-tag">{product.tag}</span>
                <div className="product-icon">
                  {product.icon}
                </div>
                <span className="product-glow"></span>
              </div>

              <div className="product-details">
                <span className="product-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <div className="product-bottom">
                  <strong>₹{product.price.toLocaleString("en-IN")}</strong>

                  <button
                    className="add-cart-btn"
                    onClick={() => addToCart(product)}
                  >
                    + Add to Cart
                  </button>
                </div>
              </div>

            </article>
          ))
        ) : (
          <div className="no-products">
            <span>🔍</span>
            <h3>No products found</h3>
            <p>Try another search or category.</p>
          </div>
        )}
      </section>

      {/* BOTTOM BANNER */}
      <section className="products-banner">
        <div>
          <span>🛡️ YOUR SECURITY MATTERS</span>
          <h2>Stay Protected. Stay Ahead.</h2>
          <p>
            Choose smarter security solutions for a safer digital future.
          </p>
        </div>
      </section>

    </main>
  );
}

export default Products;
