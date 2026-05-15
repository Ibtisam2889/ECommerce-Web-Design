import { useState, useEffect } from "react";
import Header from "./Week1/components/Header";
import Footer from "./Week1/components/Footer";
import Home from "./Week2/pages/Home";
import ProductListing from "./Week2/pages/ProductListing";
import ProductDetails from "./Week3/pages/ProductDetails";
import Cart from "./Week2/pages/Cart";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [navigationParams, setNavigationParams] = useState({});
  // Load cart from localStorage on mount
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("ecommerce_cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("ecommerce_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Parse URL and restore page state on mount
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      const [page, ...paramParts] = hash.split("&");
      const params = {};
      paramParts.forEach((param) => {
        const [key, value] = param.split("=");
        params[key] = decodeURIComponent(value);
      });
      setCurrentPage(page || "home");
      setNavigationParams(params);
    }
  }, []);

  // Handle browser back button
  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash.slice(1);
      if (hash) {
        const [page, ...paramParts] = hash.split("&");
        const params = {};
        paramParts.forEach((param) => {
          const [key, value] = param.split("=");
          params[key] = decodeURIComponent(value);
        });
        setCurrentPage(page || "home");
        setNavigationParams(params);
      } else {
        setCurrentPage("home");
        setNavigationParams({});
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateTo = (page, params = {}) => {
    setCurrentPage(page);
    setNavigationParams(params);

    // Build URL hash
    let hash = page;
    if (Object.keys(params).length > 0) {
      const paramString = Object.entries(params)
        .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
        .join("&");
      hash = `${page}&${paramString}`;
    }

    // Update browser URL
    window.history.pushState({ page, params }, "", `#${hash}`);
    window.scrollTo(0, 0);
  };

  const addToCart = (
    product,
    quantity = 1,
    selectedColor = null,
    selectedSize = null,
  ) => {
    const cartItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      category: product.category,
      quantity: quantity,
      selectedColor:
        selectedColor || (product.colors ? product.colors[0].name : null),
      selectedSize:
        selectedSize || (product.sizes ? product.sizes[0].value : null),
    };

    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) =>
          item.id === cartItem.id &&
          item.selectedColor === cartItem.selectedColor &&
          item.selectedSize === cartItem.selectedSize,
      );

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === cartItem.id &&
          item.selectedColor === cartItem.selectedColor &&
          item.selectedSize === cartItem.selectedSize
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      } else {
        return [...prevItems, cartItem];
      }
    });

    alert(`Added to cart! Total items: ${cartItems.length + 1}`);
  };

  const removeFromCart = (itemIndex) => {
    setCartItems((prevItems) =>
      prevItems.filter((_, index) => index !== itemIndex),
    );
  };

  const updateCartQuantity = (itemIndex, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemIndex);
    } else {
      setCartItems((prevItems) =>
        prevItems.map((item, index) =>
          index === itemIndex ? { ...item, quantity: newQuantity } : item,
        ),
      );
    }
  };

  return (
    <>
      <Header
        onNavigate={navigateTo}
        currentPage={currentPage}
        cartCount={cartItems.length}
      />

      <main className="main-content">
        {currentPage === "home" && (
          <Home onNavigate={navigateTo} onAddToCart={addToCart} />
        )}
        {currentPage === "products" && (
          <ProductListing
            onNavigate={navigateTo}
            defaultCategory={navigationParams.category}
            onAddToCart={addToCart}
          />
        )}
        {currentPage === "product-details" && (
          <ProductDetails
            onNavigate={navigateTo}
            productId={navigationParams.productId}
            onAddToCart={addToCart}
          />
        )}
        {currentPage === "cart" && (
          <Cart
            cartItems={cartItems}
            onNavigate={navigateTo}
            onRemoveItem={removeFromCart}
            onUpdateQuantity={updateCartQuantity}
          />
        )}
      </main>

      <Footer />
    </>
  );
}

export default App;
