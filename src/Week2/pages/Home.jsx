import React, { useState } from "react";
import { ArrowRight, Zap, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { products, categories, promotions } from "../data/products";
import "./Home.css";

function Home({ onNavigate = () => {}, onAddToCart = () => {} }) {
  const [currentPromoIndex, setCurrentPromoIndex] = useState(0);

  const handlePromoNext = () => {
    setCurrentPromoIndex((prev) => (prev + 1) % promotions.length);
  };

  const handlePromoPrev = () => {
    setCurrentPromoIndex((prev) =>
      prev === 0 ? promotions.length - 1 : prev - 1,
    );
  };

  const currentPromo = promotions[currentPromoIndex];
  const featuredProducts = products.slice(0, 6);

  return (
    <div className="home">
      {/* Hero Banner Section */}
      <section className="hero-banner">
        <div className="banner-carousel">
          <div className="banner-slide">
            <div className="banner-content">
              <h1 className="banner-title">{currentPromo.title}</h1>
              <p className="banner-subtitle">{currentPromo.subtitle}</p>
              <p className="banner-description">{currentPromo.description}</p>
              <div className="banner-cta">
                <button
                  className="btn btn-primary"
                  onClick={() => onNavigate("products")}
                >
                  {currentPromo.buttonText}
                  <ArrowRight size={18} />
                </button>
                <button className="btn btn-secondary">Learn More</button>
              </div>
            </div>
            <div className="banner-image">
              <img
                src={currentPromo.image}
                alt={currentPromo.title}
                onError={(e) => {
                  e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%23f0f0f0' width='500' height='400'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-family='sans-serif' font-size='18' fill='%23999'%3E${encodeURIComponent(currentPromo.title)}%3C/text%3E%3C/svg%3E`;
                }}
              />
              <button
                className="banner-button prev"
                onClick={() => handlePromoPrev("prev")}
              >
                <ChevronLeft size={24} />
              </button>
              <button
                className="banner-button next"
                onClick={() => handlePromoNext("next")}
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          {/* Banner Controls */}
          <div className="banner-controls">
            {promotions.map((_, index) => (
              <button
                key={index}
                className={`control-dot ${index === currentPromoIndex ? "active" : ""}`}
                onClick={() => setCurrentPromoIndex(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <div className="feature">
            <div className="feature-icon">📦</div>
            <h3>Free Shipping</h3>
            <p>On orders over $50 worldwide</p>
          </div>
          <div className="feature">
            <div className="feature-icon">🔒</div>
            <h3>Secure Payment</h3>
            <p>100% safe transactions guaranteed</p>
          </div>
          <div className="feature">
            <div className="feature-icon">↩️</div>
            <h3>Easy Returns</h3>
            <p>30-day money-back guarantee</p>
          </div>
          <div className="feature">
            <div className="feature-icon">⚡</div>
            <h3>Fast Support</h3>
            <p>24/7 customer service available</p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="section-header">
          <h2 className="section-title">Shop by Category</h2>
          <button
            className="view-all"
            onClick={() => onNavigate("products")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color: "#0066cc",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 500,
            }}
          >
            View All <ArrowRight size={16} />
          </button>
        </div>
        <div className="categories-grid">
          {categories.map((category) => (
            <div
              key={category.id}
              className="category-card"
              onClick={() =>
                onNavigate("products", { category: category.name })
              }
              style={{ cursor: "pointer" }}
            >
              <div className="category-image">
                <img
                  src={category.image}
                  alt={category.name}
                  onError={(e) => {
                    e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='250'%3E%3Crect fill='%23e0e0e0' width='300' height='250'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-family='sans-serif' font-size='16' fill='%23999'%3E${encodeURIComponent(category.name)}%3C/text%3E%3C/svg%3E`;
                  }}
                />
              </div>
              <div className="category-info">
                <h3>{category.name}</h3>
                <p>{category.count}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-products-section">
        <div className="section-header">
          <h2 className="section-title">Featured Products</h2>
          <button
            className="view-all"
            onClick={() => onNavigate("products")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color: "#0066cc",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 500,
            }}
          >
            View All <ArrowRight size={16} />
          </button>
        </div>
        <div className="products-grid">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="product-card"
              onClick={() =>
                onNavigate("product-details", { productId: product.id })
              }
              style={{ cursor: "pointer" }}
            >
              <div className="product-image-container">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                  onError={(e) => {
                    e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Crect fill='%23f0f0f0' width='250' height='250'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-family='sans-serif' font-size='14' fill='%23999'%3E${encodeURIComponent(product.name)}%3C/text%3E%3C/svg%3E`;
                  }}
                />
                {product.badge && (
                  <span className="badge">{product.badge}</span>
                )}
                {product.originalPrice > product.price && (
                  <span className="discount-badge">
                    -
                    {Math.round(
                      ((product.originalPrice - product.price) /
                        product.originalPrice) *
                        100,
                    )}
                    %
                  </span>
                )}
                <div className="product-overlay">
                  <button className="btn btn-small">Quick View</button>
                </div>
              </div>
              <div className="product-info">
                <p className="product-category">{product.category}</p>
                <h3 className="product-name">{product.name}</h3>
                <div className="product-rating">
                  <span className="stars">
                    {"★".repeat(Math.floor(product.rating))}
                    {"☆".repeat(5 - Math.floor(product.rating))}
                  </span>
                  <span className="review-count">({product.reviews})</span>
                </div>
                <div className="product-price">
                  <span className="current-price">${product.price}</span>
                  {product.originalPrice > product.price && (
                    <span className="original-price">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
                <button
                  className="btn btn-buy-now"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart(product, 1);
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="newsletter-content">
          <h2>Subscribe to Our Newsletter</h2>
          <p>
            Get exclusive deals, new arrivals, and special offers delivered to
            your inbox
          </p>
          <form className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email address"
              className="newsletter-input"
              required
            />
            <button type="submit" className="btn btn-primary">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Home;
