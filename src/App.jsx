
import React, { useState, useEffect } from 'react';
import Shop from './Shop';
import {
  Cpu,
  Printer,
  Box,
  Lightbulb,
  Headset,
  ShoppingBag,
  ArrowRight,
  Globe,
  Code2,
  Menu,
  X,
  ChevronRight,
  MessageCircle,
  Mail,
  CircuitBoard,
  CheckCircle2,
  ShoppingCart
} from 'lucide-react';

const services = [
  {
    icon: Cpu,
    number: '01',
    title: 'Electronics & Components',
    description: 'Microcontrollers, sensors, development boards and electronic components for your next project.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85'
  },
  {
    icon: Printer,
    number: '02',
    title: '3D Printing',
    description: 'Custom 3D printed parts, functional components, models and engineering prototypes.',
    image: 'https://images.unsplash.com/photo-1758387933125-5ac945b4e2cd?auto=format&fit=crop&w=1000&q=85'
  },
  {
    icon: Box,
    number: '03',
    title: '3D Designing',
    description: 'Professional CAD modelling, mechanical design and product development for your ideas.',
    image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?auto=format&fit=crop&w=1000&q=85'
  },
  {
    icon: Code2,
    number: '04',
    title: 'Programming & IoT',
    description: 'Embedded systems, microcontroller programming, automation and connected solutions.',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1000&q=85'
  },
  {
    icon: Headset,
    number: '05',
    title: 'Technical Consultation',
    description: 'Technical guidance, digital collaboration and engineering support for your projects.',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1000&q=85'
  },
  {
    icon: Globe,
    number: '06',
    title: 'Website Development',
    description: 'Modern, responsive websites and digital solutions for businesses and projects.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85'
  },
  {
    icon: ShoppingBag,
    number: '07',
    title: 'Online Store',
    description: 'Explore electronic components, development boards, sensors and maker essentials.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=85'
  },
  {
    icon: Lightbulb,
    number: '08',
    title: 'Prototyping',
    description: 'Transform concepts into practical prototypes through engineering and creative development.',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=85'
  }
];

function handleImageError(event, title) {
  const img = event.currentTarget;

  if (img.dataset.fallbackUsed === 'true') {
    img.style.visibility = 'hidden';
    return;
  }

  img.dataset.fallbackUsed = 'true';

  if (title === '3D Printing') {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1000" height="650" viewBox="0 0 1000 650">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#102b49"/>
            <stop offset="100%" stop-color="#315f85"/>
          </linearGradient>
        </defs>
        <rect width="1000" height="650" fill="url(#bg)"/>
        <circle cx="800" cy="110" r="190" fill="#4dd5e7" opacity=".09"/>
        <circle cx="180" cy="550" r="240" fill="#6485ff" opacity=".10"/>
        <g transform="translate(275 65)">
          <rect x="75" y="55" width="400" height="440" rx="18" fill="#0a1d31" stroke="#8fb5d2" stroke-width="12"/>
          <rect x="115" y="95" width="320" height="345" rx="8" fill="#183c5b" stroke="#b6d3e8" stroke-width="8"/>
          <path d="M145 130 V410 M405 130 V410 M145 410 H405" stroke="#b8d4e8" stroke-width="12" fill="none"/>
          <path d="M160 160 H390" stroke="#b8d4e8" stroke-width="9"/>
          <rect x="235" y="145" width="85" height="45" rx="8" fill="#00b7d2"/>
          <rect x="270" y="185" width="18" height="60" rx="5" fill="#d9edf8"/>
          <path d="M279 245 L250 300 L308 300 Z" fill="#f4a340"/>
          <path d="M250 300 L250 350 L308 350 L308 300" fill="#35c7d6"/>
          <path d="M250 350 L235 375 L323 375 L308 350" fill="#35c7d6"/>
          <rect x="130" y="455" width="290" height="22" rx="8" fill="#d4e5f0"/>
          <circle cx="475" cy="135" r="38" fill="none" stroke="#e6f4fb" stroke-width="13"/>
          <path d="M475 97 V135 L501 150" stroke="#e6f4fb" stroke-width="9" fill="none"/>
          <path d="M130 35 H420" stroke="#8fb5d2" stroke-width="10"/>
          <path d="M95 510 H455" stroke="#8fb5d2" stroke-width="13"/>
        </g>
        <text x="500" y="600" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-size="30" font-weight="bold" letter-spacing="5">3D PRINTING</text>
      </svg>
    `;

    img.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  } else {
    img.style.visibility = 'hidden';
  }
}

function ContactOptions() {
  return (
    <details className="kt-contact-dropdown">
      <summary className="kt-button kt-button-primary">
        Contact Us <ArrowRight size={18} />
      </summary>

      <div className="kt-dropdown-content">
        <a href="https://wa.me/918050111705" target="_blank" rel="noreferrer">
          <MessageCircle size={20} />
          <span>
            <strong>WhatsApp</strong>
            <small>Chat with our team</small>
          </span>
        </a>

        <a href="mailto:customerservice.kadronictech@gmail.com">
          <Mail size={20} />
          <span>
            <strong>Email Us</strong>
            <small>Send us your enquiry</small>
          </span>
        </a>
      </div>
    </details>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="kt-header">
      <a href="#home" className="kt-brand" onClick={closeMenu}>
        <img src="/kad%20logo.png" alt="KADRONIC Technologies" />
      </a>

      <nav className={`kt-nav ${menuOpen ? 'kt-nav-open' : ''}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#services" onClick={closeMenu}>Services</a>
        <a href="#products" onClick={closeMenu}>Products</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </nav>

      <a href="/shop" className="kt-shop-button">
        <ShoppingBag size={18} />
        Shop Now
      </a>

      <button
        type="button"
        className="kt-mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="kt-hero" id="home">
      <div className="kt-video-background">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=85"
        >
          <source src="/kadronic-showreel.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="kt-hero-overlay" />
      <div className="kt-hero-grid" />

      <div className="kt-hero-content">
        <h1>
          Turning Ideas
          <br />
          Into <span>Innovation.</span>
        </h1>

        <p>
          From electronic circuits and intelligent programming
          to 3D engineering, prototyping and digital solutions —
          we help transform ideas into reality.
        </p>

        <div className="kt-hero-actions">
          <a href="#services" className="kt-button kt-button-primary">
            Explore Our Services <ArrowRight size={18} />
          </a>

          <a href="/shop" className="kt-button kt-button-glass">
            Explore Store <ShoppingBag size={18} />
          </a>
        </div>
      </div>

      <div className="kt-hero-bottom">
        <span>ENGINEER YOUR IDEAS</span>
        <a href="#services" className="kt-scroll-indicator">
          SCROLL TO EXPLORE <ChevronRight size={15} />
        </a>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="kt-section kt-services" id="services">
      <div className="kt-section-heading">
        <span className="kt-eyebrow">WHAT WE DO</span>
        <h2>
          Technology Meets <span>Creativity.</span>
        </h2>
        <p>
          Complete engineering, electronics and digital solutions
          for makers, students, businesses and innovators.
        </p>
      </div>

      <div className="kt-service-grid">
        {services.map(({ icon: Icon, number, title, description, image }) => (
          <article className="kt-service-card" key={number}>
            <div className="kt-service-image">
              <img
                src={image}
                alt={title}
                loading="lazy"
                onError={(event) => handleImageError(event, title)}
              />

              <span className="kt-service-number">{number}</span>

              <div className="kt-service-image-icon">
                <Icon size={22} />
              </div>
            </div>

            <div className="kt-service-body">
              <h3>{title}</h3>
              <p>{description}</p>

              <a href="#contact" className="kt-service-link">
                Explore Service <ArrowRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Products() {
  return (
    <section className="kt-section kt-products" id="products">
      <div className="kt-products-inner">
        <div className="kt-products-copy">
          <span className="kt-eyebrow">KADRONIC ONLINE STORE</span>

          <h2>
            Everything You Need to <span>Build.</span>
          </h2>

          <p>
            Discover electronic components, microcontrollers,
            sensors, development boards and accessories for
            your next innovation.
          </p>

          <div className="kt-product-features">
            <div><CheckCircle2 size={17} /> Electronic Components</div>
            <div><CheckCircle2 size={17} /> Sensors & Modules</div>
            <div><CheckCircle2 size={17} /> Development Boards</div>
          </div>

          <a href="/shop" className="kt-button kt-button-primary">
            Explore Products <ArrowRight size={18} />
          </a>
        </div>

        <div className="kt-product-visual">
          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85"
            alt="Electronic components and development boards"
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.visibility = 'hidden';
            }}
          />

          <div className="kt-product-overlay" />

          <div className="kt-product-floating">
            <ShoppingCart size={22} />
            <span>
              <strong>Electronics Store</strong>
              <small>Components • Sensors • Modules</small>
            </span>
          </div>

          <div className="kt-product-chip">
            <Cpu size={18} />
            Technology Essentials
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="kt-contact-section" id="contact">
      <div className="kt-contact-decoration">
        <CircuitBoard size={180} strokeWidth={0.5} />
      </div>

      <div className="kt-contact-copy">
        <span className="kt-eyebrow">LET'S CREATE SOMETHING</span>

        <h2>
          Your Next Idea Starts <span>Here.</span>
        </h2>

        <p>
          Have a project, a product requirement or an idea?
          Connect with KADRONIC Technologies.
        </p>
      </div>

      <ContactOptions />
    </section>
  );
}

function Footer() {
  return (
    <footer className="kt-footer">
      <div className="kt-footer-main">
        <div className="kt-footer-brand">
          <img src="/kad%20logo.png" alt="KADRONIC Technologies" />
          <p>Turning Ideas Into Innovation.</p>
          <span className="kt-footer-caption">
            Engineering ideas into practical solutions.
          </span>
        </div>

        <div className="kt-footer-links">
          <strong>Explore</strong>
          <a href="#home">Home</a>
          <a href="#services">Our Services</a>
          <a href="/shop">Online Store</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="kt-footer-links">
          <strong>Our Services</strong>
          <a href="#services">Electronics & Components</a>
          <a href="#services">3D Printing & Designing</a>
          <a href="#services">Programming & IoT</a>
          <a href="#services">Website Development</a>
          <a href="#services">Prototyping</a>
        </div>

        <div className="kt-footer-links">
          <strong>Get in Touch</strong>

          <a href="https://wa.me/918050111705" target="_blank" rel="noreferrer">
            WhatsApp: +91 8050111705
          </a>

          <a href="mailto:customerservice.kadronictech@gmail.com">
            customerservice.kadronictech@gmail.com
          </a>

          <span>Instagram: Kadronic Technologies</span>
        </div>
      </div>

      <div className="kt-footer-bottom">
        <span>
          © {new Date().getFullYear()} KADRONIC Technologies.
          All rights reserved.
        </span>
        <span>ENGINEER YOUR IDEAS.</span>
      </div>
    </footer>
  );
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleNavigation = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handleNavigation);

    return () => {
      window.removeEventListener('popstate', handleNavigation);
    };
  }, []);

  if (currentPath === '/shop' || currentPath === '/shop/') {
    return <Shop />;
  }

  return (
    <div className="kt-website">
      <Header />

      <main>
        <Hero />
        <Services />
        <Products />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
