import { useState } from "react";
import "./App.css";

const categories = [
  { name: "All", icon: "✨" },
  { name: "Free Food", icon: "🍱" },
  { name: "New Openings", icon: "🏬" },
  { name: "Offers", icon: "🏷️" },
];

const offers = [
  {
    id: 1,
    title: "Sunday Electronics Sale",
    shop: "Demo Electronics Store",
    category: "Offers",
    discount: "UP TO 50% OFF",
    location: "Sitabuldi, Nagpur",
    distance: "2.3 km away",
    icon: "🎧",
    color: "blue",
  },
  {
    id: 2,
    title: "New Cafe Opening",
    shop: "Demo Cafe",
    category: "New Openings",
    discount: "FREE SAMPLE",
    location: "Dharampeth, Nagpur",
    distance: "3.1 km away",
    icon: "☕",
    color: "orange",
  },
  {
    id: 3,
    title: "Community Food Event",
    shop: "Demo Community Organizer",
    category: "Free Food",
    discount: "FREE · ₹0",
    location: "Sadar, Nagpur",
    distance: "4.2 km away",
    icon: "🍛",
    color: "green",
  },
];

function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredOffers = offers.filter((offer) => {
    const matchesCategory =
      category === "All" || offer.category === category;

    const searchText = search.toLowerCase();

    const matchesSearch =
      offer.title.toLowerCase().includes(searchText) ||
      offer.shop.toLowerCase().includes(searchText) ||
      offer.location.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app">
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon">F</span>
          <span>FREE <b>NEAR YOU</b></span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#offers">Explore Offers</a>
          <a href="#about">About</a>
        </nav>

        <a href="#business" className="business-button">
          List Your Business <span>↗</span>
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="location-label">
              <span>📍</span> NAGPUR, MAHARASHTRA
            </div>

            <h1>
              Discover What's
              <br />
              <span>Near You.</span>
            </h1>

            <p>
              Find free food, exciting new openings and amazing
              local offers around your neighbourhood.
            </p>

            <div className="search-box">
              <span>🔍</span>
              <input
                type="text"
                placeholder="Search shops, products or offers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button onClick={() => document.getElementById("offers")?.scrollIntoView({ behavior: "smooth" })}>
                Search
              </button>
            </div>

            <div className="hero-note">
              <span>✓</span> Your neighbourhood. Your opportunities.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-circle circle-one"></div>
            <div className="visual-circle circle-two"></div>

            <div className="floating-card food-card">
              <span>🍱</span>
              <div>
                <b>Free Food</b>
                <small>Discover nearby</small>
              </div>
            </div>

            <div className="floating-card offer-card">
              <span>🏷️</span>
              <div>
                <b>Special Offers</b>
                <small>Explore local deals</small>
              </div>
            </div>

            <div className="hero-location-pin">📍</div>
            <div className="visual-caption">
              <b>Explore Nagpur</b>
              <small>Discover what is happening nearby</small>
            </div>
          </div>
        </section>

        <section className="categories section" id="categories">
          <div className="section-heading">
            <div>
              <span className="eyebrow">EXPLORE</span>
              <h2>Explore Categories</h2>
              <p>What are you looking for today?</p>
            </div>
          </div>

          <div className="category-grid">
            {categories.slice(1).map((item) => (
              <button
                className={`category-card ${
                  category === item.name ? "selected" : ""
                }`}
                key={item.name}
                onClick={() => {
                  setCategory(item.name);
                  document.getElementById("offers")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
              >
                <span className="category-icon">{item.icon}</span>
                <span>{item.name}</span>
                <span className="category-arrow">↗</span>
              </button>
            ))}
          </div>
        </section>

        <section className="offers section" id="offers">
          <div className="section-heading offers-heading">
            <div>
              <span className="eyebrow">AROUND YOUR AREA</span>
              <h2>Discover Local Opportunities</h2>
              <p>Explore offers and events near Nagpur.</p>
            </div>
          </div>

          <div className="filter-row">
            {categories.map((item) => (
              <button
                key={item.name}
                className={`filter-button ${
                  category === item.name ? "active" : ""
                }`}
                onClick={() => setCategory(item.name)}
              >
                {item.icon} {item.name}
              </button>
            ))}
          </div>

          <div className="offer-grid">
            {filteredOffers.length > 0 ? (
              filteredOffers.map((offer) => (
                <article className="offer-card" key={offer.id}>
                  <div className={`offer-image ${offer.color}`}>
                    <span className="offer-emoji">{offer.icon}</span>
                    <span className="demo-tag">DEMO LISTING</span>
                  </div>

                  <div className="offer-details">
                    <span className="offer-category">{offer.category}</span>
                    <h3>{offer.title}</h3>
                    <p className="shop-name">{offer.shop}</p>

                    <div className="offer-discount">
                      {offer.discount}
                    </div>

                    <div className="offer-location">
                      📍 {offer.location}
                    </div>

                    <div className="offer-footer">
                      <span>{offer.distance}</span>
                      <button
                        onClick={() =>
                          alert("Shop details will be connected in a later phase.")
                        }
                      >
                        View Details ↗
                      </button>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <p className="empty-state">
                No matching demo listings found. Try another search.
              </p>
            )}
          </div>
        </section>

        <section className="business-banner" id="business">
          <div>
            <span className="eyebrow">FOR LOCAL BUSINESSES</span>
            <h2>Have an offer to share?</h2>
            <p>
              Bring your business closer to local customers.
            </p>
          </div>
          <button onClick={() => alert("Business registration will be added later.")}>
            List Your Business ↗
          </button>
        </section>
      </main>

      <footer id="about">
        <a href="/" className="brand footer-brand">
          <span className="brand-icon">F</span>
          <span>FREE <b>NEAR YOU</b></span>
        </a>
        <p>Your neighbourhood. Your opportunities. All in one place.</p>
        <small>© 2026 FREE NEAR YOU. All rights reserved.</small>
      </footer>
    </div>
  );
}

export default App;