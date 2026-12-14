import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./App.css";

const API_BASE = "http://localhost:5000";

function App() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [tshirts, setTshirts] = useState([]);
  const [loading, setLoading] = useState(true);

  const category = searchParams.get("category");

  useEffect(() => {
    setLoading(true);
    const url = category ? `${API_BASE}/api/tshirts?category=${category}` : `${API_BASE}/api/tshirts`;
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setTshirts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [category]);

  const setCat = (cat) => {
    if (cat) {
      setSearchParams({ category: cat });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="nav">
          <Link to="/" className="logo">
            VEIRDO
          </Link>
          <nav className="nav-links">
            <button className={category === null ? "nav-link active" : "nav-link"} onClick={() => setCat(null)}>
              All
            </button>
            <button className={category === "men" ? "nav-link active" : "nav-link"} onClick={() => setCat("men")}>
              Men
            </button>
            <button className={category === "women" ? "nav-link active" : "nav-link"} onClick={() => setCat("women")}>
              Women
            </button>
          </nav>
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <div className="hero-inner">
            <h1>Minimal tees. Timeless fit.</h1>
            <p>Clean, everyday t-shirts for men and women.</p>
          </div>
        </section>

        <section className="products">
          <div className="section-header">
            <h2>{category ? (category === "men" ? "Men" : "Women") + " T-Shirts" : "T-Shirts"}</h2>
          </div>
          {loading ? (
            <div className="loading">Loading...</div>
          ) : (
            <div className="grid">
              {tshirts.map((t) => (
                <article className="card" key={t.id}>
                  <div className="card-img">
                    <img src={t.image} alt={t.name} loading="lazy" />
                  </div>
                  <div className="card-body">
                    <h3 className="card-title">{t.name}</h3>
                    <p className="card-price">₹{t.price}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <span>© {new Date().getFullYear()} VEIRDO</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
