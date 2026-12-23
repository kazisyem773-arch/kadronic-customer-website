
import React from 'react';
import {
  Cpu, Printer, Box, Lightbulb, Headset,
  ShoppingBag, Search, Menu, ArrowRight, Zap
} from 'lucide-react';

const services = [
  {
    icon: Cpu,
    title: 'Electronics & Components',
    description: 'Electronic components, sensors, development boards and accessories.'
  },
  {
    icon: Box,
    title: '3D Designing',
    description: 'Professional 3D modelling and CAD design for your ideas.'
  },
  {
    icon: Printer,
    title: '3D Printing',
    description: 'Quality 3D printing for functional parts, models and custom projects.'
  },
  {
    icon: Lightbulb,
    title: 'Prototyping',
    description: 'Turn concepts into practical prototypes and innovative solutions.'
  },
  {
    icon: Headset,
    title: 'Technical Consultation',
    description: 'Technical guidance and support for your electronics projects.'
  }
];

export default function App() {
  return (
    <div className="website">
      <header className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon">K</span>
          <span>
            <strong>KADRONIC</strong>
            <small>TECHNOLOGIES</small>
          </span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#products">Products</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#products" className="cart-button">
          <ShoppingBag size={18} />
          Shop Now
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">
              <Zap size={15} /> ELECTRONICS & INNOVATION
            </span>

            <h1>
              Turning Ideas<br />
              Into <span>Innovation.</span>
            </h1>

            <p>
              Your destination for electronic components, 3D designing,
              3D printing and innovative engineering solutions.
            </p>

            <div className="hero-actions">
              <a href="#products" className="primary-button">
                Explore Products <ArrowRight size={18} />
              </a>
              <a href="#services" className="secondary-button">
                Our Services
              </a>
            </div>
          </div>

          <div className="hero-art">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="hero-symbol">
              <span>K</span>
              <small>ENGINEER YOUR IDEAS</small>
            </div>
            <div className="floating-chip chip-one">PCB</div>
            <div className="floating-chip chip-two">3D</div>
            <div className="floating-chip chip-three">IoT</div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-heading">
            <span className="eyebrow">WHAT WE DO</span>
            <h2>Our Services</h2>
            <p>Complete solutions for makers, students and innovators.</p>
          </div>

          <div className="service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article className="service-card" key={service.title}>
                  <div className="service-icon">
                    <Icon size={26} />
                  </div>
                  <span className="service-number">0{index + 1}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="products section" id="products">
          <div className="products-heading">
            <div>
              <span className="eyebrow">OUR STORE</span>
              <h2>Explore Our Products</h2>
              <p>Find the components and materials for your next project.</p>
            </div>
            <div className="search-placeholder">
              <Search size={18} />
              <span>Search products</span>
            </div>
          </div>

          <div className="empty-products">
            <div className="empty-icon">
              <ShoppingBag size={32} />
            </div>
            <h3>Our product catalogue is coming soon</h3>
            <p>Our latest products will appear here.</p>
          </div>
        </section>

        <section className="contact-banner" id="contact">
          <div>
            <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
            <h2>Let's Build Something Great.</h2>
            <p>Get in touch with KADRONIC Technologies.</p>
          </div>
          <a href="mailto:contact@kadronictechnologies.com">
            Contact Us <ArrowRight size={18} />
          </a>
        </section>
      </main>

      <footer>
        <div className="footer-brand">KADRONIC TECHNOLOGIES</div>
        <p>Turning Ideas Into Innovation.</p>
        <small>© {new Date().getFullYear()} KADRONIC Technologies. All rights reserved.</small>
      </footer>
    </div>
  );
}
