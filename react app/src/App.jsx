import React, { useState } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");

  const products = [
    {
      id: 1,
      name: "Apple iPhone 15",
      price: "₹79,999",
      category: "Mobiles",
    },
    {
      id: 2,
      name: "HP Laptop",
      price: "₹54,999",
      category: "Electronics",
    },
    {
      id: 3,
      name: "Boat Headphones",
      price: "₹1,999",
      category: "Accessories",
    },
    {
      id: 4,
      name: "Smart Watch",
      price: "₹3,499",
      category: "Wearables",
    },
    {
      id: 5,
      name: "Gaming Mouse",
      price: "₹899",
      category: "Accessories",
    },
    {
      id: 6,
      name: "Samsung TV",
      price: "₹45,000",
      category: "Electronics",
    },
  ];

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="logo">amazon</div>

        <input
          type="text"
          placeholder="Search Amazon"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="nav-links">
          <p>Hello, User</p>
          <p>Returns & Orders</p>
          <p>Cart 🛒</p>
        </div>
      </header>

      {/* Banner */}
      <section className="banner">
        <h1>Welcome to Amazon Clone</h1>
        <p>Discover amazing products at best prices.</p>
      </section>

      {/* Categories */}
      <section className="categories">
        <div className="category-box">Mobiles</div>
        <div className="category-box">Fashion</div>
        <div className="category-box">Electronics</div>
        <div className="category-box">Home</div>
      </section>

      {/* Product Section */}
      <section className="products">
        <h2>Featured Products</h2>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="card" key={product.id}>
              <img
                src="https://via.placeholder.com/200"
                alt={product.name}
              />
              <h3>{product.name}</h3>
              <p>{product.category}</p>
              <h4>{product.price}</h4>
              <button>Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div>
          <h3>Get to Know Us</h3>
          <p>About Us</p>
          <p>Careers</p>
          <p>Investor Relations</p>
        </div>

        <div>
          <h3>Connect With Us</h3>
          <p>Facebook</p>
          <p>Instagram</p>
          <p>Twitter</p>
        </div>

        <div>
          <h3>Make Money With Us</h3>
          <p>Sell on Amazon</p>
          <p>Affiliate Program</p>
          <p>Advertise Products</p>
        </div>
      </footer>
    </div>
  );
}

export default App;