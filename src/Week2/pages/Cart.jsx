import React from "react";
import { ChevronRight, Trash2, Plus, Minus } from "lucide-react";
import "./Cart.css";

function Cart({
  cartItems = [],
  onNavigate = () => {},
  onRemoveItem = () => {},
  onUpdateQuantity = () => {},
}) {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const shipping = subtotal > 50 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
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
            <span className="breadcrumb-current">Cart</span>
          </div>
        </div>

        {/* Empty Cart */}
        <section className="empty-cart-section">
          <div className="empty-cart-container">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your Cart is Empty</h2>
            <p>Start shopping to add items to your cart</p>
            <button
              className="btn btn-primary"
              onClick={() => onNavigate("products")}
            >
              Continue Shopping
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="cart-page">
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
          <span className="breadcrumb-current">Cart</span>
        </div>
      </div>

      {/* Cart Content */}
      <section className="cart-section">
        <div className="cart-container">
          {/* Cart Items */}
          <div className="cart-items-wrapper">
            <h1 className="cart-title">Shopping Cart</h1>
            <div className="cart-items">
              {cartItems.map((item, index) => (
                <div key={index} className="cart-item">
                  <div className="item-image">
                    <img
                      src={item.image}
                      alt={item.name}
                      onError={(e) => {
                        e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect fill='%23f0f0f0' width='100' height='100'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-family='sans-serif' font-size='12' fill='%23999'%3E${encodeURIComponent(item.name)}%3C/text%3E%3C/svg%3E`;
                      }}
                    />
                  </div>

                  <div className="item-details">
                    <h3 className="item-name">{item.name}</h3>
                    <p className="item-category">{item.category}</p>
                    <div className="item-options">
                      {item.selectedColor && (
                        <span className="option-badge">
                          Color: {item.selectedColor}
                        </span>
                      )}
                      {item.selectedSize && (
                        <span className="option-badge">
                          Size: {item.selectedSize}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="item-quantity">
                    <button
                      className="qty-btn"
                      onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                    >
                      <Minus size={16} />
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => {
                        const newQty = parseInt(e.target.value);
                        if (newQty > 0) {
                          onUpdateQuantity(index, newQty);
                        }
                      }}
                      className="qty-input"
                    />
                    <button
                      className="qty-btn"
                      onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  <div className="item-price">
                    <p className="price-label">Price</p>
                    <p className="price-value">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  <button
                    className="item-remove"
                    onClick={() => onRemoveItem(index)}
                    title="Remove item"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <h2 className="summary-title">Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal ({cartItems.length} items)</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>
                {shipping === 0 ? (
                  <span className="free">FREE</span>
                ) : (
                  `$${shipping.toFixed(2)}`
                )}
              </span>
            </div>

            <div className="summary-row">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-row total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button className="btn btn-checkout">Proceed to Checkout</button>

            <button
              className="btn btn-continue"
              onClick={() => onNavigate("products")}
            >
              Continue Shopping
            </button>

            {subtotal < 50 && (
              <div className="free-shipping-info">
                <p>
                  Add ${(50 - subtotal).toFixed(2)} more to get FREE shipping!
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Recommended Products Section */}
      <section className="recommended-section">
        <div className="recommended-container">
          <h2>You Might Also Like</h2>
          <div className="recommended-grid">
            <div className="recommended-item">
              <div className="item-placeholder">
                <img
                  src="/src/assets/products/product-5.jfif"
                  alt="Recommended"
                  onError={(e) => {
                    e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='150'%3E%3Crect fill='%23f0f0f0' width='150' height='150'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-family='sans-serif' font-size='12' fill='%23999'%3EProduct%3C/text%3E%3C/svg%3E`;
                  }}
                />
              </div>
              <h3>Premium Laptop Stand</h3>
              <p className="rec-price">$49.99</p>
              <button className="btn btn-small">Add to Cart</button>
            </div>

            <div className="recommended-item">
              <div className="item-placeholder">
                <img
                  src="/src/assets/products/product-6.jfif"
                  alt="Recommended"
                  onError={(e) => {
                    e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='150'%3E%3Crect fill='%23f0f0f0' width='150' height='150'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-family='sans-serif' font-size='12' fill='%23999'%3EProduct%3C/text%3E%3C/svg%3E`;
                  }}
                />
              </div>
              <h3>USB-C Cable (2m)</h3>
              <p className="rec-price">$19.99</p>
              <button className="btn btn-small">Add to Cart</button>
            </div>

            <div className="recommended-item">
              <div className="item-placeholder">
                <img
                  src="/src/assets/products/product-7.jfif"
                  alt="Recommended"
                  onError={(e) => {
                    e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='150'%3E%3Crect fill='%23f0f0f0' width='150' height='150'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-family='sans-serif' font-size='12' fill='%23999'%3EProduct%3C/text%3E%3C/svg%3E`;
                  }}
                />
              </div>
              <h3>Phone Screen Protector</h3>
              <p className="rec-price">$9.99</p>
              <button className="btn btn-small">Add to Cart</button>
            </div>

            <div className="recommended-item">
              <div className="item-placeholder">
                <img
                  src="/src/assets/products/product-8.jfif"
                  alt="Recommended"
                  onError={(e) => {
                    e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='150'%3E%3Crect fill='%23f0f0f0' width='150' height='150'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-family='sans-serif' font-size='12' fill='%23999'%3EProduct%3C/text%3E%3C/svg%3E`;
                  }}
                />
              </div>
              <h3>Wireless Charger</h3>
              <p className="rec-price">$29.99</p>
              <button className="btn btn-small">Add to Cart</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Cart;
