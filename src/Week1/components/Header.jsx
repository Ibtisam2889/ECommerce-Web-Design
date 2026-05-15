import { Heart, Search, ShoppingBag, ShoppingCart, ShoppingCartIcon, User, UserCircle } from "lucide-react";
import React from "react";

function Header({
  onNavigate = () => {},
  currentPage = "home",
  cartCount = 0,
}) {
  const [searchQuery, setSearchQuery] = React.useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate("product-details");
      setSearchQuery("");
    }
  };
  const headerStyle = {
    backgroundColor: "white",
    padding: 0,
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
  };

  const headerContainerStyle = {
    maxWidth: "1400px",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "15px 30px",
    gap: "30px",
  };

  const logoStyle = {
    flexShrink: 0,
    minWidth: "150px",
  };

  const logoTextStyle = {
    fontSize: "24px",
    fontWeight: 700,
    backgroundImage: "linear-gradient(to top, rgba(63, 114, 253, 0.95) 0%, rgba(19, 52, 197, 0.7) 50%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    letterSpacing: "2px",
    display: "block",
  };

  const searchContainerStyle = {
    flex: 1,
    maxWidth: "400px",
    display: "flex",
    backgroundColor: "white",
    borderRadius: "25px",
    overflow: "hidden",
    boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
  };

  const searchInputStyle = {
    flex: 1,
    border: "none",
    padding: "12px 20px",
    fontSize: "14px",
    outline: "none",
    color: "#333",
    fontFamily: "inherit",
  };

  const searchBtnStyle = {
    background: "none",
    border: "none",
    padding: "0 15px",
    cursor: "pointer",
    color: "#0066cc",
    fontSize: "16px",
    display: "flex",
    alignItems: "center",
    transition: "color 0.3s ease",
  };

  const navMenuStyle = {
    flex: 1,
    display: "flex",
    justifyContent: "center",
  };

  const navListStyle = {
    listStyle: "none",
    display: "flex",
    gap: "30px",
    margin: 0,
    padding: 0,
  };

  const navLinkStyle = {
    color: "#333",
    textDecoration: "none",
    fontSize: "15px",
    fontWeight: 500,
    transition: "all 0.3s ease",
    position: "relative",
    paddingBottom: "8px",
    display: "inline-block",
  };

  const headerIconsStyle = {
    display: "flex",
    gap: "15px",
    flexShrink: 0,
  };

  const iconBtnStyle = {
    background: "rgba(0, 0, 0, 0.05)",
    border: "1px solid #e5e5e5",
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    transition: "all 0.3s ease",
    position: "relative",
  };

  const cartCountStyle = {
    position: "absolute",
    top: "-8px",
    right: "-8px",
    backgroundColor: "#ff6b35",
    color: "white",
    borderRadius: "50%",
    width: "20px",
    height: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "11px",
    fontWeight: 700,
  };

  return (
    <>
      <header style={headerStyle}>
        <div className="header-container" style={headerContainerStyle}>
          {/* Logo */}
          <div className="logo" style={logoStyle}>
            <span className="logo-text" style={logoTextStyle}>
              TECH SHOP
            </span>
          </div>

          {/* Search Bar */}
          <form
            className="search-container"
            style={searchContainerStyle}
            onSubmit={handleSearch}
          >
            <input
              type="text"
              placeholder="Search for products..."
              style={searchInputStyle}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="search-btn" style={searchBtnStyle}>
              <span><Search/></span>
            </button>
          </form>

          {/* Navigation Menu */}
          <nav className="nav-menu" style={navMenuStyle}>
            <ul className="nav-list" style={navListStyle}>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("home");
                  }}
                  style={{
                    ...navLinkStyle,
                    color: currentPage === "home" ? "#0066cc" : "#333",
                    borderBottom:
                      currentPage === "home"
                        ? "3px solid #0066cc"
                        : "3px solid transparent",
                  }}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("products");
                  }}
                  style={{
                    ...navLinkStyle,
                    color: currentPage === "products" ? "#0066cc" : "#333",
                    borderBottom:
                      currentPage === "products"
                        ? "3px solid #0066cc"
                        : "3px solid transparent",
                  }}
                >
                  Products
                </a>
              </li>
              <li>
                <a href="#about" style={navLinkStyle}>
                  About
                </a>
              </li>
              <li>
                <a href="#contact" style={navLinkStyle}>
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          {/* Right Icons */}
          <div className="header-icons" style={headerIconsStyle}>
            <button className="icon-btn" style={iconBtnStyle}>
              <span><Heart/></span>
            </button>
            <button
              className="icon-btn"
              style={iconBtnStyle}
              onClick={() => onNavigate("cart")}
            >
              <span><ShoppingBag/></span>
              {cartCount > 0 && <span style={cartCountStyle}>{cartCount}</span>}
            </button>
            <button className="icon-btn" style={iconBtnStyle}>
              <span><UserCircle/></span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
