import './App.css';

function App() {
  return (
    <div className="App">
      <header className="header">
        <div className="logo">anthropic</div>
        <nav>
          <ul className="nav">
            <li><a href="#features">Research</a></li>
            <li><a href="#cta">Products</a></li>
            <li><a href="#footer">Company</a></li>
          </ul>
        </nav>
      </header>

      <section className="hero">
        <h1>AI safety is a technical&nbsp;problem</h1>
        <p>
          We build reliable, interpretable, and steerable AI systems.
          Safety and capability go hand in hand.
        </p>
        <a href="#features" className="btn-primary">Explore Our Work</a>
      </section>

      <section className="features" id="features">
        <div className="features-header">
          <h2>What we build</h2>
          <p>Research-driven products that push the frontier responsibly</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">&#x1F9E0;</div>
            <h3>Claude</h3>
            <p>
              Our AI assistant designed to be helpful, harmless, and honest.
              Built with constitutional AI principles at its core.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">&#x1F52C;</div>
            <h3>Interpretability</h3>
            <p>
              Understanding how models think and make decisions.
              Making the black box transparent and trustworthy.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">&#x1F6E1;</div>
            <h3>Alignment</h3>
            <p>
              Ensuring AI systems act in accordance with human values
              and intentions as they become more capable.
            </p>
          </div>
        </div>
      </section>

      <section className="cta" id="cta">
        <h2>Build with Claude</h2>
        <p>Start integrating Claude into your applications today</p>
        <a href="#features" className="btn-primary">Get Started</a>
      </section>

      <footer className="footer" id="footer">
        <span>&copy; 2026 Anthropic Style App. Built with React.</span>
        <ul className="footer-links">
          <li><a href="#features">Research</a></li>
          <li><a href="#cta">Careers</a></li>
          <li><a href="#footer">Blog</a></li>
        </ul>
      </footer>
    </div>
  );
}

export default App;
