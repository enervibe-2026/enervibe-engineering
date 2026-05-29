import './App.css'

function App() {
  return (
    <div>
      <header className="navbar">
        <div className="logo-section">
          <h1 className="logo">Enervibe Engineering</h1>
          <p className="tagline">
            Green Energy & EV Engineering Solutions
          </p>
        </div>

        <nav>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="hero-content">
          <h2>Green Energy Solutions for a Sustainable Future</h2>

          <p>
            Enervibe Engineering is founded in Tamil Nadu with a vision
            to support sustainable green power development through
            innovative engineering solutions.
          </p>

          <p>
            We provide solar, wind, EV vehicle design consultation,
            electrical and electronics engineering support.
          </p>
        </div>
      </section>

      <section id="about" className="section">
        <h2>About Us</h2>

        <p>
          Enervibe Engineering focuses on renewable energy systems,
          sustainable engineering solutions, and green industrial
          technologies.
        </p>

        <p>
          Our company supports industries through innovative electrical,
          electronics, and renewable energy consultation services for
          a cleaner and energy-efficient future.
        </p>
      </section>

      <section id="services" className="section services">
        <h2>Services</h2>

        <div className="service-grid">
          <div className="card">
            <h3>Solar Plant</h3>
            <p>
              Solar power generation consultation and engineering support.
            </p>
          </div>

          <div className="card">
            <h3>Wind Mill</h3>
            <p>
              Wind energy engineering and renewable power solutions.
            </p>
          </div>

          <div className="card">
            <h3>Bio Gas</h3>
            <p>
              Bio gas plant planning and green energy support services.
            </p>
          </div>

          <div className="card">
            <h3>EV Vehicle Design</h3>
            <p>
              EV electrical and electronics consultation solutions.
            </p>
          </div>

          <div className="card">
            <h3>Green Packaging Solutions</h3>
            <p>
              Eco-friendly and sustainable industrial packaging support.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact">
        <h2>Contact</h2>

        <p><strong>Company:</strong> Enervibe Engineering</p>
        <p><strong>Contact Person:</strong> R. Jeganathan</p>
        <p><strong>Location:</strong> Tiruppur, Tamil Nadu</p>
        <p><strong>Phone:</strong> 9788334349</p>
        <p><strong>Website:</strong> enervibeengineering.co.in</p>
      </section>
    </div>
  )
}

export default App