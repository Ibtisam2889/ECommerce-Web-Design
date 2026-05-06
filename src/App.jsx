import Header from "./Week1/components/Header";
import Footer from "./Week1/components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Header />

      <main className="main-content">
        <section className="hero-section">
          <div className="hero-content">
            <h1>Welcome to TechShop</h1>
            <p>Discover the latest electronics and gadgets at amazing prices</p>
            <button className="cta-button">Shop Now</button>
          </div>
        </section>

        <section className="products-section">
          <h2>Featured Products</h2>
          <div className="products-grid">
            {/* Product cards will go here */}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
