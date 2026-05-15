import React, { useState, useMemo } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { products } from "../data/products";
import "./ProductListing.css";

function ProductListing({
  onNavigate = () => {},
  defaultCategory = null,
  onAddToCart = () => {},
}) {
  const [selectedCategory, setSelectedCategory] = useState(defaultCategory);
  const [selectedRating, setSelectedRating] = useState(null);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Get unique categories
  const categories = [...new Set(products.map((p) => p.category))];

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch =
        !selectedCategory || product.category === selectedCategory;
      const priceMatch =
        product.price >= priceRange[0] && product.price <= priceRange[1];
      const ratingMatch =
        !selectedRating || Math.floor(product.rating) === selectedRating;
      return categoryMatch && priceMatch && ratingMatch;
    });
  }, [selectedCategory, priceRange, selectedRating]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];
    switch (sortBy) {
      case "price-low":
        return sorted.sort((a, b) => a.price - b.price);
      case "price-high":
        return sorted.sort((a, b) => b.price - a.price);
      case "rating":
        return sorted.sort((a, b) => b.rating - a.rating);
      case "newest":
        return sorted.reverse();
      default:
        return sorted;
    }
  }, [filteredProducts, sortBy]);

  // Paginate products
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = sortedProducts.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handleClearFilters = () => {
    setSelectedCategory(null);
    setSelectedRating(null);
    setPriceRange([0, 1000]);
    setCurrentPage(1);
  };

  return (
    <div className="product-listing">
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
          <span className="breadcrumb-current">Products</span>
          {selectedCategory && (
            <>
              <ChevronRight size={18} className="breadcrumb-separator" />
              <span className="breadcrumb-current">{selectedCategory}</span>
            </>
          )}
        </div>
      </div>

      <div className="listing-container">
        {/* Sidebar - Filters */}
        <aside className="listing-sidebar">
          <div className="filter-section">
            <h3 className="filter-title">Categories</h3>
            <div className="category-filter">
              {categories.map((category) => (
                <label key={category} className="filter-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedCategory === category}
                    onChange={(e) =>
                      setSelectedCategory(e.target.checked ? category : null)
                    }
                  />
                  <span>{category}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h3 className="filter-title">Price Range</h3>
            <div className="price-filter">
              <div className="price-input">
                <input
                  type="number"
                  placeholder="Min"
                  value={priceRange[0]}
                  onChange={(e) =>
                    setPriceRange([Number(e.target.value), priceRange[1]])
                  }
                  className="price-input-field"
                />
              </div>
              <div className="price-input">
                <input
                  type="number"
                  placeholder="Max"
                  value={priceRange[1]}
                  onChange={(e) =>
                    setPriceRange([priceRange[0], Number(e.target.value)])
                  }
                  className="price-input-field"
                />
              </div>
              <button className="filter-btn">Filter</button>
            </div>
          </div>

          <div className="filter-section">
            <h3 className="filter-title">Rating</h3>
            <div className="rating-filter">
              {[5, 4, 3, 2, 1].map((rating) => (
                <label key={rating} className="filter-checkbox">
                  <input
                    type="radio"
                    name="rating"
                    checked={selectedRating === rating}
                    onChange={() => setSelectedRating(rating)}
                  />
                  <span>
                    {"★".repeat(rating)}
                    {"☆".repeat(5 - rating)} & Up
                  </span>
                </label>
              ))}
            </div>
          </div>

          <button className="clear-filters-btn" onClick={handleClearFilters}>
            Clear All Filters
          </button>
        </aside>

        {/* Main Content */}
        <div className="listing-content">
          {/* Top Bar */}
          <div className="listing-topbar">
            <p className="results-info">
              Showing {startIndex + 1}-
              {Math.min(startIndex + itemsPerPage, sortedProducts.length)} of{" "}
              {sortedProducts.length} results
            </p>
            <div className="topbar-controls">
              <div className="sort-container">
                <label htmlFor="sort">Sort By:</label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="sort-select"
                >
                  <option value="featured">Featured</option>
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rating</option>
                </select>
              </div>
              <div className="view-toggle">
                <button
                  className={`view-btn ${viewMode === "grid" ? "active" : ""}`}
                  onClick={() => setViewMode("grid")}
                >
                  ⊞
                </button>
                <button
                  className={`view-btn ${viewMode === "list" ? "active" : ""}`}
                  onClick={() => setViewMode("list")}
                >
                  ☰
                </button>
              </div>
            </div>
          </div>

          {/* Products Display */}
          {paginatedProducts.length > 0 ? (
            <div className={`products-display ${viewMode}-view`}>
              {paginatedProducts.map((product) => (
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
          ) : (
            <div className="no-products">
              <p>No products found. Try adjusting your filters.</p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination-container">
              <p className="pagination-info">
                Page {currentPage} of {totalPages}
              </p>
              <div className="pagination-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      className={`page-number ${page === currentPage ? "active" : ""}`}
                      onClick={() => {
                        setCurrentPage(page);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      {page}
                    </button>
                  ),
                )}
              </div>
              {currentPage < totalPages && (
                <button
                  className="load-more-btn"
                  onClick={() => {
                    setCurrentPage(currentPage + 1);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  Load More
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductListing;
