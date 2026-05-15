import React, { useState } from "react";
import { Star, Heart, Share2, ChevronLeft, ChevronRight } from "lucide-react";
import { getProductDetails, relatedProducts } from "../data/productDetails";
import "./ProductDetails.css";

function ProductDetails({
  onNavigate = () => {},
  productId = 1,
  onAddToCart = () => {},
}) {
  const product = getProductDetails(productId);
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0].value);
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  const handleAddToCart = () => {
    onAddToCart(product, quantity, selectedColor, selectedSize);
    setQuantity(1);
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0) {
      setQuantity(value);
    }
  };

  const handleImageNav = (direction) => {
    if (direction === "next") {
      setCurrentImageIndex((prev) => (prev + 1) % product.gallery.length);
    } else {
      setCurrentImageIndex(
        (prev) => (prev - 1 + product.gallery.length) % product.gallery.length,
      );
    }
  };

  const renderStars = (rating) => {
    return (
      <div className="star-rating">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < Math.floor(rating) ? "filled" : ""}
            fill={i < Math.floor(rating) ? "currentColor" : "none"}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="product-details-page">
      {/* Breadcrumbs */}
      <div className="breadcrumbs">
        <div className="breadcrumbs-container">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("home");
            }}
            className="breadcrumb-link"
          >
            Home
          </a>
          <ChevronRight size={18} className="breadcrumb-separator" />
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("products");
            }}
            className="breadcrumb-link"
          >
            Products
          </a>
          <ChevronRight size={18} className="breadcrumb-separator" />
          <span className="breadcrumb-current">{product.name}</span>
        </div>
      </div>

      {/* Product Details Section */}
      <section className="product-section">
        <div className="product-container">
          {/* Product Images */}
          <div className="product-images">
            <div className="main-image">
              <img
                src={product.gallery[currentImageIndex]}
                alt={product.name}
                onError={(e) => {
                  e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='500'%3E%3Crect fill='%23f0f0f0' width='400' height='500'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-family='sans-serif' font-size='16' fill='%23999'%3E${encodeURIComponent(product.name)}%3C/text%3E%3C/svg%3E`;
                }}
              />
              <button
                className="nav-button prev"
                onClick={() => handleImageNav("prev")}
              >
                <ChevronLeft size={24} />
              </button>
              <button
                className="nav-button next"
                onClick={() => handleImageNav("next")}
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="image-thumbnails">
              {product.gallery.map((img, index) => (
                <div
                  key={index}
                  className={`thumbnail ${
                    index === currentImageIndex ? "active" : ""
                  }`}
                  onClick={() => setCurrentImageIndex(index)}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    onError={(e) => {
                      e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Crect fill='%23e0e0e0' width='80' height='80'/%3E%3C/svg%3E`;
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="product-info">
            {/* Title and Rating */}
            <div className="product-header">
              <h1 className="product-title">{product.name}</h1>
              <div className="rating-section">
                {renderStars(product.rating)}
                <span className="rating-text">
                  {product.rating} ({product.reviews.length} reviews)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="price-section">
              <span className="current-price">${product.price}</span>
              <span className="original-price">${product.originalPrice}</span>
              <span className="discount">
                -
                {Math.round(
                  ((product.originalPrice - product.price) /
                    product.originalPrice) *
                    100,
                )}
                %
              </span>
            </div>

            {/* Description */}
            <p className="product-description">{product.description}</p>

            {/* Stock Status */}
            <div className="stock-status">
              {product.inStock ? (
                <span className="in-stock">✓ In Stock</span>
              ) : (
                <span className="out-of-stock">Out of Stock</span>
              )}
            </div>

            {/* Color Selection */}
            <div className="selector-group">
              <label className="selector-label">Color: {selectedColor}</label>
              <div className="color-options">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    className={`color-option ${
                      selectedColor === color.name ? "selected" : ""
                    }`}
                    style={{ backgroundColor: color.value }}
                    onClick={() => setSelectedColor(color.name)}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection Dropdown */}
            <div className="selector-group">
              <label htmlFor="size-select" className="selector-label">
                Size
              </label>
              <select
                id="size-select"
                className="size-dropdown"
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
              >
                {product.sizes.map((size) => (
                  <option key={size.id} value={size.value}>
                    {size.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Quantity Selector */}
            <div className="selector-group">
              <label htmlFor="quantity" className="selector-label">
                Quantity
              </label>
              <div className="quantity-selector">
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  −
                </button>
                <input
                  id="quantity"
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={handleQuantityChange}
                  className="qty-input"
                />
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button
                className="btn btn-add-to-cart"
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                Add to Cart
              </button>
              <button
                className={`btn btn-wishlist ${isWishlisted ? "wishlisted" : ""}`}
                onClick={() => setIsWishlisted(!isWishlisted)}
              >
                <Heart
                  size={20}
                  fill={isWishlisted ? "currentColor" : "none"}
                />
              </button>
              <button className="btn btn-share">
                <Share2 size={20} />
              </button>
            </div>

            {/* Additional Info */}
            <div className="additional-info">
              <div className="info-item">
                <span className="info-label">Delivery</span>
                <span className="info-value">
                  Free shipping on orders over $50
                </span>
              </div>
              <div className="info-item">
                <span className="info-label">Returns</span>
                <span className="info-value">30-day return policy</span>
              </div>
              <div className="info-item">
                <span className="info-label">Warranty</span>
                <span className="info-value">2-year manufacturer warranty</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="tabs-section">
        <div className="tabs-container">
          <div className="tabs-header">
            <button
              className={`tab-button ${activeTab === "description" ? "active" : ""}`}
              onClick={() => setActiveTab("description")}
            >
              Description & Specs
            </button>
            <button
              className={`tab-button ${activeTab === "reviews" ? "active" : ""}`}
              onClick={() => setActiveTab("reviews")}
            >
              Reviews ({product.reviews.length})
            </button>
            <button
              className={`tab-button ${activeTab === "shipping" ? "active" : ""}`}
              onClick={() => setActiveTab("shipping")}
            >
              Shipping Info
            </button>
          </div>

          {/* Description & Specs Tab */}
          {activeTab === "description" && (
            <div className="tab-content">
              <div className="specs-grid">
                <div className="specs-column">
                  <h3>Key Features</h3>
                  <ul className="features-list">
                    {product.features.map((feature, index) => (
                      <li key={index}>✓ {feature}</li>
                    ))}
                  </ul>
                </div>
                <div className="specs-column">
                  <h3>Technical Specifications</h3>
                  <table className="specs-table">
                    <tbody>
                      {product.specifications.map((spec, index) => (
                        <tr key={index}>
                          <td className="spec-label">{spec.label}</td>
                          <td className="spec-value">{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === "reviews" && (
            <div className="tab-content">
              <div className="reviews-container">
                <div className="reviews-summary">
                  <div className="overall-rating">
                    <div className="rating-number">{product.rating}</div>
                    <div className="rating-stars">
                      {renderStars(product.rating)}
                    </div>
                    <div className="review-count">
                      Based on {product.reviews.length} reviews
                    </div>
                  </div>
                </div>

                <div className="reviews-list">
                  <h3>Customer Reviews</h3>
                  {product.reviews.map((review) => (
                    <div key={review.id} className="review-item">
                      <div className="review-header">
                        <div className="reviewer-info">
                          <h4 className="reviewer-name">{review.author}</h4>
                          <span className="review-date">{review.date}</span>
                        </div>
                        <div className="review-rating">
                          {renderStars(review.rating)}
                        </div>
                      </div>
                      <h5 className="review-title">{review.title}</h5>
                      <p className="review-comment">{review.comment}</p>
                      <div className="review-footer">
                        <button className="helpful-btn">
                          👍 Helpful ({review.helpful})
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Shipping Info Tab */}
          {activeTab === "shipping" && (
            <div className="tab-content">
              <div className="shipping-info">
                <h3>Shipping & Returns</h3>
                <div className="info-section">
                  <h4>Free Shipping</h4>
                  <p>
                    Free standard shipping on all orders over $50. Orders under
                    $50 have a flat shipping rate of $5.99.
                  </p>
                </div>
                <div className="info-section">
                  <h4>Delivery Times</h4>
                  <ul>
                    <li>Standard Shipping: 5-7 business days</li>
                    <li>
                      Express Shipping: 2-3 business days (additional fee)
                    </li>
                    <li>
                      Overnight Shipping: Next business day (additional fee)
                    </li>
                  </ul>
                </div>
                <div className="info-section">
                  <h4>Returns & Exchanges</h4>
                  <p>
                    We offer a hassle-free 30-day return policy. If you're not
                    completely satisfied with your purchase, return it in
                    original condition for a full refund.
                  </p>
                </div>
                <div className="info-section">
                  <h4>Warranty</h4>
                  <p>
                    This product comes with a 2-year manufacturer warranty
                    covering defects in materials and workmanship.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Products Section */}
      <section className="related-products-section">
        <div className="section-container">
          <h2 className="section-title">Related Products</h2>
          <div className="related-products-grid">
            {relatedProducts.map((relatedProduct) => (
              <div
                key={relatedProduct.id}
                className="product-card"
                onClick={() =>
                  onNavigate("product-details", {
                    productId: relatedProduct.id,
                  })
                }
                style={{ cursor: "pointer" }}
              >
                <div className="product-image">
                  {relatedProduct.badge && (
                    <span className="product-badge">
                      {relatedProduct.badge}
                    </span>
                  )}
                  <img
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    onError={(e) => {
                      e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f0f0f0' width='200' height='200'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-family='sans-serif' font-size='12' fill='%23999'%3E${encodeURIComponent(relatedProduct.name)}%3C/text%3E%3C/svg%3E`;
                    }}
                  />
                </div>
                <div className="product-details-mini">
                  <h3 className="product-name-mini">{relatedProduct.name}</h3>
                  <div className="rating-mini">
                    {renderStars(relatedProduct.rating)}
                    <span className="rating-count">
                      ({relatedProduct.reviews})
                    </span>
                  </div>
                  <div className="price-mini">
                    <span className="current-price">
                      ${relatedProduct.price}
                    </span>
                    {relatedProduct.originalPrice && (
                      <span className="original-price">
                        ${relatedProduct.originalPrice}
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      padding: "0 8px 8px",
                    }}
                  >
                    <button
                      className="btn btn-view"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate("product-details", {
                          productId: relatedProduct.id,
                        });
                      }}
                      style={{ flex: 1 }}
                    >
                      View
                    </button>
                    <button
                      className="btn btn-view"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(relatedProduct, 1);
                      }}
                      style={{ flex: 1, backgroundColor: "#0066cc", color: "#fff" }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProductDetails;
