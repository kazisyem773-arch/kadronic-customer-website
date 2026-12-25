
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

/* IMAGE FALLBACK */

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

/* CONTACT DROPDOWN */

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

/* HEADER */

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

/* HERO */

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

/* SERVICES */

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


/* KADRONIC TECH MARKET */

function Products() {
  return (
    <section className="kt-section kt-products" id="products">
      <div className="kt-market-inner">

        {/* TOP IDENTITY */}
        <div className="kt-market-top">
          <div className="kt-market-brand">
            <span className="kt-market-brand-icon">
              <Cpu size={19} />
            </span>
            <span>KADRONIC <strong>TECH MARKET</strong></span>
          </div>

          <span className="kt-market-index">
            <span>01</span> / COMPONENTS & TECHNOLOGY
          </span>
        </div>

        {/* MAIN SHOWCASE */}
        <div className="kt-market-main">

          <div className="kt-market-copy">
            <span className="kt-market-kicker">
              ENGINEER YOUR NEXT IDEA
            </span>

            <h2>
              Build
              <span> Beyond</span>
              <span className="kt-market-outline"> Limits.</span>
            </h2>

            <p>
              The components, tools and technology that turn
              ambitious ideas into real-world innovation.
              Find what you need to create something extraordinary.
            </p>

            <div className="kt-market-categories">
              <span>01 / ELECTRONICS</span>
              <span>02 / SENSORS</span>
              <span>03 / DEVELOPMENT BOARDS</span>
              <span>04 / TOOLS</span>
            </div>

            <a href="/shop" className="kt-market-cta">
              <span>EXPLORE THE COLLECTION</span>
              <ArrowRight size={20} />
            </a>

            <div className="kt-market-footnote">
              <span className="kt-market-live-dot" />
              YOUR NEXT PROJECT STARTS HERE
            </div>
          </div>

          {/* VISUAL SHOWCASE */}
          <div className="kt-market-showcase">

            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=90"
              alt="Detailed electronic circuit board"
              loading="lazy"
            />

            <div className="kt-market-image-shade" />

            <div className="kt-market-image-label">
              <span>ENGINEERING / 001</span>
              <span>TECHNOLOGY IN MOTION</span>
            </div>

            <div className="kt-market-floating-label">
              <span className="kt-market-floating-icon">
                <Cpu size={23} />
              </span>
              <span>
                <small>DISCOVER OUR RANGE</small>
                <strong>Electronics & Innovation</strong>
              </span>
              <ArrowRight size={18} />
            </div>

            <div className="kt-market-side-number">K / 01</div>
          </div>
        </div>

        {/* CATEGORY STRIP */}
        <div className="kt-market-bottom">
          <div>
            <span className="kt-market-bottom-number">01</span>
            <span>
              <strong>Components</strong>
              <small>Electronic essentials</small>
            </span>
          </div>

          <div>
            <span className="kt-market-bottom-number">02</span>
            <span>
              <strong>Sensors & Modules</strong>
              <small>Explore possibilities</small>
            </span>
          </div>

          <div>
            <span className="kt-market-bottom-number">03</span>
            <span>
              <strong>Development Boards</strong>
              <small>Build and prototype</small>
            </span>
          </div>

          <div>
            <span className="kt-market-bottom-number">04</span>
            <span>
              <strong>Tools & Accessories</strong>
              <small>Made for makers</small>
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}


/* CONTACT */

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

/* FOOTER */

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

<a
  href="https://www.instagram.com/kadronic_technologies/"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Visit KADRONIC Technologies on Instagram"
>
  Instagram: Kadronic Technologies
</a>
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

/* MAIN APP */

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

  const openShop = (event) => {
    const link = event.target.closest('a');

    if (!link || link.getAttribute('href') !== '/shop') {
      return;
    }

    event.preventDefault();
    window.history.pushState({}, '', '/shop');
    setCurrentPath('/shop');
    window.scrollTo(0, 0);
  };

  if (currentPath === '/shop' || currentPath === '/shop/') {
    return <Shop />;
  }

  return (
    <div className="kt-website" onClick={openShop}>
      <Header />

      <main>
        <Hero />
        <Services />
        <Products />
        <Contact />
      </main>

      <Footer />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap');

        .kt-website {
          --kt-ink: #14243d;
          --kt-muted: #64748b;
          --kt-cyan: #00a9c7;
          --kt-blue: #3569e8;
          --kt-violet: #8562dc;
          color: var(--kt-ink);
          background: #f7f9fd;
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
          scroll-behavior: smooth;
        }

        .kt-website *,
        .kt-website *::before,
        .kt-website *::after {
          box-sizing: border-box;
        }

        .kt-website a {
          text-decoration: none;
        }

        .kt-website button {
          font: inherit;
        }

        /* HEADER */

        .kt-header {
          height: 86px;
          padding: 0 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          position: relative;
          z-index: 20;
          background: rgba(255,255,255,.94);
          border-bottom: 1px solid #e7edf5;
          backdrop-filter: blur(20px);
        }

        .kt-brand img {
          display: block;
          width: 205px;
          max-height: 68px;
          object-fit: contain;
        }

        .kt-nav {
          display: flex;
          align-items: center;
          gap: 36px;
        }

        .kt-nav a {
          color: #43516a;
          font-size: 14px;
          font-weight: 700;
          transition: color .2s;
        }

        .kt-nav a:hover {
          color: var(--kt-cyan);
        }

        .kt-shop-button,
        .kt-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          border-radius: 11px;
          font-weight: 750;
          transition: transform .25s, box-shadow .25s;
        }

        .kt-shop-button {
          padding: 14px 20px;
          color: white;
          background: linear-gradient(110deg,#087fc8,#4167e9);
          font-size: 14px;
        }

        .kt-button {
          padding: 15px 22px;
          font-size: 14px;
        }

        .kt-button:hover,
        .kt-shop-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(35,100,190,.2);
        }

        .kt-button-primary {
          background: linear-gradient(105deg,#00a9c7,#416de9 65%,#8562dc);
          color: white;
          box-shadow: 0 10px 28px rgba(0,150,210,.23);
        }

        .kt-mobile-menu {
          display: none;
          border: 0;
          background: transparent;
          color: var(--kt-ink);
          cursor: pointer;
        }

        /* HERO */

        .kt-hero {
          min-height: 690px;
          position: relative;
          isolation: isolate;
          display: flex;
          align-items: center;
          padding: 90px 9% 115px;
          overflow: hidden;
          background: #07162a;
          color: white;
        }

        .kt-video-background,
        .kt-video-background video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .kt-video-background {
          z-index: -3;
          background: #07162a;
        }

        .kt-video-background video {
          object-fit: cover;
          opacity: .75;
        }

        .kt-hero-overlay {
          position: absolute;
          inset: 0;
          z-index: -2;
          background:
            linear-gradient(90deg,rgba(5,16,34,.96) 0%,rgba(5,18,39,.83) 48%,rgba(5,18,39,.34) 100%),
            linear-gradient(0deg,rgba(5,16,34,.55),transparent 45%);
        }

        .kt-hero-grid {
          position: absolute;
          inset: 0;
          z-index: -1;
          opacity: .13;
          pointer-events: none;
          background-image:
            linear-gradient(rgba(120,200,255,.2) 1px,transparent 1px),
            linear-gradient(90deg,rgba(120,200,255,.2) 1px,transparent 1px);
          background-size: 65px 65px;
          mask-image: linear-gradient(90deg,black,transparent 90%);
        }

        .kt-hero-content {
          max-width: 760px;
          animation: ktAppear .9s ease both;
        }

        @keyframes ktAppear {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .kt-hero h1 {
          color: white;
          font-family: 'Space Grotesk',sans-serif;
          font-size: clamp(48px,6.2vw,82px);
          letter-spacing: -3.8px;
          line-height: 1.04;
          margin: 0 0 22px;
          font-weight: 700;
        }

        .kt-hero h1 span,
        .kt-section-heading h2 span,
        .kt-products-copy h2 span,
        .kt-contact-copy h2 span {
          background: linear-gradient(100deg,#22d4e8,#6485ff 60%,#b18aff);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
        }

        .kt-hero-content > p {
          max-width: 590px;
          color: rgba(235,244,255,.78);
          font-size: 17px;
          line-height: 1.9;
        }

        .kt-hero-actions {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
          margin-top: 34px;
        }

        .kt-button-glass {
          color: white;
          border: 1px solid rgba(255,255,255,.36);
          background: rgba(255,255,255,.09);
          backdrop-filter: blur(10px);
        }

        .kt-hero-bottom {
          position: absolute;
          bottom: 25px;
          left: 9%;
          right: 9%;
          display: flex;
          justify-content: space-between;
          color: rgba(255,255,255,.57);
          font-size: 10px;
          letter-spacing: 2px;
          font-weight: 800;
        }

        .kt-scroll-indicator {
          display: flex;
          align-items: center;
          gap: 8px;
          color: inherit;
        }

        /* SERVICES */

        .kt-section {
          padding: 105px 7%;
        }

        .kt-services {
          background:
            radial-gradient(ellipse at 0 20%,rgba(0,180,220,.07),transparent 35%),
            radial-gradient(ellipse at 100% 85%,rgba(130,100,240,.07),transparent 35%),
            #f7f9fd;
        }

        .kt-section-heading {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 55px;
        }

        .kt-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 11px;
          font-weight: 850;
          letter-spacing: 2.5px;
          color: #078fae;
        }

        .kt-section-heading h2,
        .kt-products-copy h2,
        .kt-contact-copy h2 {
          color: #14243d;
          font-family: 'Space Grotesk',sans-serif;
          font-size: clamp(32px,4vw,48px);
          letter-spacing: -1.7px;
          line-height: 1.15;
          margin: 17px 0;
          font-weight: 700;
        }

        .kt-section-heading p,
        .kt-products-copy p,
        .kt-contact-copy p {
          color: var(--kt-muted);
          line-height: 1.85;
          font-size: 15px;
        }

        .kt-service-grid {
          display: grid;
          grid-template-columns: repeat(4,minmax(0,1fr));
          gap: 23px;
          max-width: 1500px;
          margin: auto;
        }

        .kt-service-card {
          overflow: hidden;
          background: white;
          border: 1px solid #e6ecf5;
          border-radius: 17px;
          box-shadow: 0 12px 35px rgba(28,53,95,.055);
          transition: transform .3s,box-shadow .3s,border-color .3s;
        }

        .kt-service-card:hover {
          transform: translateY(-8px);
          border-color: #9bd9e8;
          box-shadow: 0 22px 45px rgba(28,80,140,.12);
        }

        .kt-service-image {
          height: 180px;
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg,#102b49,#315f85);
        }

        .kt-service-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .6s;
        }

        .kt-service-card:hover .kt-service-image img {
          transform: scale(1.07);
        }

        .kt-service-image::after {
          content: "";
          position: absolute;
          inset: 35% 0 0;
          background: linear-gradient(transparent,rgba(8,20,40,.22));
          pointer-events: none;
        }

        .kt-service-number {
          position: absolute;
          z-index: 2;
          top: 13px;
          right: 13px;
          padding: 7px 10px;
          color: white;
          background: rgba(9,26,52,.72);
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 8px;
          font-size: 11px;
          font-weight: 800;
        }

        .kt-service-image-icon {
          position: absolute;
          z-index: 2;
          left: 15px;
          bottom: 15px;
          display: grid;
          place-items: center;
          width: 43px;
          height: 43px;
          border-radius: 12px;
          color: white;
          background: linear-gradient(135deg,#00a9c7,#456de9);
          box-shadow: 0 6px 20px rgba(0,110,190,.25);
        }

        .kt-service-body {
          padding: 22px;
        }

        .kt-service-body h3 {
          color: #1a2b45;
          font-family: 'Space Grotesk',sans-serif;
          font-size: 17px;
          margin: 0 0 10px;
          font-weight: 700;
        }

        .kt-service-body p {
          color: #718096;
          font-size: 13px;
          line-height: 1.8;
          min-height: 70px;
          margin: 0;
        }

        .kt-service-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 17px;
          color: #087fae;
          font-size: 12px;
          font-weight: 800;
          transition: color .2s;
        }

        .kt-service-link:hover {
          color: #7655d9;
        }


/* KADRONIC TECH MARKET */

        .kt-products {
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(circle at 85% 12%,rgba(38,190,195,.10),transparent 28%),
            linear-gradient(135deg,#f8fafb 0%,#ffffff 55%,#f0f5f8 100%);
          border-top: 1px solid #e8edf0;
          border-bottom: 1px solid #e8edf0;
        }

        .kt-market-inner {
          max-width: 1450px;
          margin: auto;
        }

        .kt-market-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 25px;
          border-bottom: 1px solid #dfe7eb;
        }

        .kt-market-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #152b3b;
          font-size: 13px;
          font-weight: 850;
          letter-spacing: 2px;
        }

        .kt-market-brand strong {
          color: #08a6ae;
        }

        .kt-market-brand-icon {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          color: white;
          background: #142d3d;
          border-radius: 11px;
        }

        .kt-market-index {
          color: #8998a3;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .kt-market-index span {
          color: #08a6ae;
        }

        .kt-market-main {
          display: grid;
          grid-template-columns: .88fr 1.12fr;
          gap: 65px;
          align-items: center;
          padding: 65px 0 55px;
        }

        .kt-market-copy {
          max-width: 550px;
        }

        .kt-market-kicker {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #079ba5;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 3px;
        }

        .kt-market-kicker::before {
          content: "";
          width: 25px;
          height: 2px;
          background: #08afb4;
        }

        .kt-market-copy h2 {
          margin: 25px 0;
          color: #172c3b;
          font-family: 'Space Grotesk',sans-serif;
          font-size: clamp(55px,6.2vw,88px);
          font-weight: 750;
          letter-spacing: -5px;
          line-height: .99;
        }

        .kt-market-copy h2 > span {
          display: block;
          color: #0b9fa8;
        }

        .kt-market-copy h2 .kt-market-outline {
          color: transparent;
          -webkit-text-stroke: 1.5px #253e4e;
        }

        .kt-market-copy > p {
          max-width: 440px;
          margin: 0;
          color: #72818d;
          font-size: 15px;
          line-height: 1.9;
        }

        .kt-market-categories {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 13px 18px;
          margin: 31px 0;
          padding: 21px 0;
          border-top: 1px solid #e0e8eb;
          border-bottom: 1px solid #e0e8eb;
        }

        .kt-market-categories span {
          color: #657783;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.1px;
        }

        .kt-market-cta {
          display: inline-flex;
          min-height: 58px;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
          padding: 0 22px;
          color: white;
          background: #142f40;
          border: 1px solid #142f40;
          border-radius: 5px;
          text-decoration: none;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 1.3px;
          transition: background .25s,transform .25s;
        }

        .kt-market-cta:hover {
          background: #079da7;
          border-color: #079da7;
          transform: translateY(-3px);
        }

        .kt-market-cta svg {
          color: #70e1dc;
          transition: transform .25s;
        }

        .kt-market-cta:hover svg {
          transform: translateX(5px);
        }

        .kt-market-footnote {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 25px;
          color: #8b9aa4;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .kt-market-live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #10b6a5;
          box-shadow: 0 0 0 4px rgba(16,182,165,.12);
        }

        /* PRODUCT SHOWCASE */

        .kt-market-showcase {
          position: relative;
          min-width: 0;
          height: 525px;
          overflow: hidden;
          isolation: isolate;
          background: #142b3c;
          border-radius: 3px;
          box-shadow: 0 28px 65px rgba(24,48,65,.17);
        }

        .kt-market-showcase > img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform .8s ease;
        }

        .kt-market-showcase:hover > img {
          transform: scale(1.045);
        }

        .kt-market-image-shade {
          position: absolute;
          inset: 0;
          z-index: 1;
          background:
            linear-gradient(180deg,rgba(10,26,39,.22),transparent 35%),
            linear-gradient(0deg,rgba(7,22,34,.88),transparent 65%);
        }

        .kt-market-image-label {
          position: absolute;
          z-index: 2;
          top: 25px;
          left: 25px;
          right: 25px;
          display: flex;
          justify-content: space-between;
          gap: 10px;
          color: rgba(255,255,255,.88);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .kt-market-floating-label {
          position: absolute;
          z-index: 2;
          left: 25px;
          right: 25px;
          bottom: 28px;
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 19px;
          color: #193344;
          background: rgba(255,255,255,.95);
          border: 1px solid rgba(255,255,255,.8);
          box-shadow: 0 15px 40px rgba(0,0,0,.18);
        }

        .kt-market-floating-icon {
          width: 47px;
          height: 47px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          color: white;
          background: #0c9da6;
          border-radius: 3px;
        }

        .kt-market-floating-label > span:nth-child(2) {
          flex: 1;
          min-width: 0;
        }

        .kt-market-floating-label small,
        .kt-market-floating-label strong {
          display: block;
        }

        .kt-market-floating-label small {
          margin-bottom: 6px;
          color: #84949e;
          font-size: 8px;
          font-weight: 850;
          letter-spacing: 1.5px;
        }

        .kt-market-floating-label strong {
          color: #1b3445;
          font-size: 14px;
          font-weight: 800;
        }

        .kt-market-floating-label > svg {
          color: #079da6;
          flex-shrink: 0;
        }

        .kt-market-side-number {
          position: absolute;
          z-index: 2;
          top: 50%;
          right: 17px;
          color: rgba(255,255,255,.65);
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 2px;
          writing-mode: vertical-rl;
        }

        /* CATEGORY STRIP */

        .kt-market-bottom {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          border-top: 1px solid #dfe7eb;
          padding-top: 25px;
          gap: 20px;
        }

        .kt-market-bottom > div {
          display: flex;
          align-items: flex-start;
          gap: 13px;
          padding-right: 12px;
        }

        .kt-market-bottom-number {
          color: #0aa2a9;
          font-size: 11px;
          font-weight: 850;
          letter-spacing: 1px;
        }

        .kt-market-bottom strong,
        .kt-market-bottom small {
          display: block;
        }

        .kt-market-bottom strong {
          color: #203b4c;
          font-size: 12px;
          font-weight: 800;
        }

        .kt-market-bottom small {
          margin-top: 6px;
          color: #8a99a3;
          font-size: 10px;
        }

        /* TABLET */

        @media(max-width: 1000px) {
          .kt-market-main {
            grid-template-columns: 1fr 1fr;
            gap: 35px;
          }

          .kt-market-showcase {
            height: 450px;
          }

          .kt-market-copy h2 {
            font-size: clamp(48px,6vw,68px);
          }

          .kt-market-bottom {
            grid-template-columns: 1fr 1fr;
            row-gap: 25px;
          }
        }

        /* MOBILE */

        @media(max-width: 760px) {
          .kt-market-top {
            align-items: flex-start;
            gap: 15px;
            flex-direction: column;
          }

          .kt-market-main {
            grid-template-columns: 1fr;
            gap: 35px;
            padding: 45px 0 40px;
          }

          .kt-market-copy h2 {
            font-size: clamp(55px,12vw,76px);
            letter-spacing: -3.5px;
          }

          .kt-market-copy > p {
            font-size: 14px;
          }

          .kt-market-showcase {
            height: 390px;
          }

          .kt-market-bottom {
            grid-template-columns: 1fr 1fr;
            gap: 22px 12px;
          }

          .kt-market-bottom strong {
            font-size: 11px;
          }
        }

        @media(max-width: 480px) {
          .kt-market-brand {
            font-size: 11px;
          }

          .kt-market-index {
            font-size: 9px;
          }

          .kt-market-copy h2 {
            font-size: 54px;
          }

          .kt-market-categories {
            grid-template-columns: 1fr 1fr;
            gap: 13px 8px;
          }

          .kt-market-categories span {
            font-size: 8px;
          }

          .kt-market-showcase {
            height: 320px;
          }

          .kt-market-image-label {
            font-size: 7px;
          }

          .kt-market-floating-label {
            left: 13px;
            right: 13px;
            bottom: 15px;
            padding: 13px;
            gap: 10px;
          }

          .kt-market-floating-label strong {
            font-size: 11px;
          }

          .kt-market-bottom {
            grid-template-columns: 1fr;
          }
        }


        /* CONTACT */

        .kt-contact-section {
          position: relative;
          overflow: visible;
          padding: 80px 9%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
          background:
            radial-gradient(ellipse at 90% 20%,rgba(0,190,220,.15),transparent 40%),
            linear-gradient(115deg,#edf4ff,#f8faff);
          border-bottom: 1px solid #dfe8f4;
        }

        .kt-contact-decoration {
          position: absolute;
          right: 27%;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(55,120,190,.07);
          pointer-events: none;
        }

        .kt-contact-copy {
          position: relative;
          z-index: 1;
          max-width: 650px;
        }

        .kt-contact-copy h2 {
          margin-bottom: 10px;
        }

        .kt-contact-copy p {
          margin: 0;
        }

        .kt-contact-dropdown {
          position: relative;
          z-index: 10;
          flex-shrink: 0;
        }

        .kt-contact-dropdown summary {
          list-style: none;
          cursor: pointer;
        }

        .kt-contact-dropdown summary::-webkit-details-marker {
          display: none;
        }

        .kt-dropdown-content {
          position: absolute;
          right: 0;
          top: calc(100% + 12px);
          width: 245px;
          padding: 9px;
          display: flex;
          flex-direction: column;
          gap: 5px;
          background: white;
          border: 1px solid #e4ebf4;
          border-radius: 15px;
          box-shadow: 0 15px 45px rgba(30,55,100,.16);
          animation: ktMenuIn .2s ease;
        }

        @keyframes ktMenuIn {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .kt-dropdown-content a {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 13px;
          color: #243750;
          border-radius: 10px;
          transition: background .2s;
        }

        .kt-dropdown-content a:hover {
          background: #eff7ff;
        }

        .kt-dropdown-content a > svg {
          color: #078eae;
          flex-shrink: 0;
        }

        .kt-dropdown-content strong,
        .kt-dropdown-content small {
          display: block;
        }

        .kt-dropdown-content strong {
          font-size: 13px;
        }

        .kt-dropdown-content small {
          margin-top: 3px;
          color: #8290a4;
          font-size: 11px;
        }

        /* FOOTER */

        .kt-footer {
          background: #101d31;
          color: white;
          padding: 60px 7% 0;
        }

        .kt-footer-main {
          max-width: 1450px;
          margin: auto;
          display: grid;
          grid-template-columns: 1.3fr 1fr 1.2fr 1.5fr;
          gap: 40px;
          padding-bottom: 50px;
        }

        .kt-footer-brand img {
          display: block;
          width: 205px;
          max-height: 70px;
          object-fit: contain;
          background: white;
          border-radius: 5px;
          padding: 4px;
        }

        .kt-footer-brand p {
          color: #b4c2d8;
          font-size: 13px;
          margin-top: 17px;
        }

        .kt-footer-caption {
          display: block;
          margin-top: 9px;
          color: #8192aa;
          font-size: 11px;
          line-height: 1.7;
        }

        .kt-footer-links {
          display: flex;
          flex-direction: column;
          gap: 13px;
          align-items: flex-start;
          min-width: 0;
        }

        .kt-footer-links strong {
          color: white;
          margin-bottom: 5px;
          font-size: 14px;
        }

        .kt-footer-links a,
        .kt-footer-links span {
          color: #aab8cc;
          font-size: 12px;
          line-height: 1.6;
          overflow-wrap: anywhere;
          transition: color .2s;
        }

        .kt-footer-links a:hover {
          color: #72dced;
        }

        .kt-footer-bottom {
          max-width: 1450px;
          min-height: 65px;
          margin: auto;
          border-top: 1px solid rgba(255,255,255,.12);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          color: #8fa0b8;
          font-size: 11px;
        }

        /* TABLET */

        @media(max-width: 1150px) {
          .kt-service-grid {
            grid-template-columns: repeat(2,minmax(0,1fr));
          }

          .kt-footer-main {
            grid-template-columns: repeat(2,minmax(0,1fr));
          }

          .kt-products-inner {
            gap: 35px;
          }
        }

        /* MOBILE */

        @media(max-width: 760px) {
          .kt-header {
            height: 75px;
            padding: 0 5%;
            gap: 10px;
          }

          .kt-brand img {
            width: 165px;
          }

          .kt-mobile-menu {
            display: grid;
            place-items: center;
          }

          .kt-nav {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            padding: 22px 6%;
            background: white;
            border-bottom: 1px solid #e6edf6;
            box-shadow: 0 15px 25px rgba(20,40,80,.08);
          }

          .kt-nav-open {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 22px;
          }

          .kt-shop-button {
            margin-left: auto;
            padding: 11px 13px;
            font-size: 12px;
          }

          .kt-hero {
            min-height: 680px;
            padding: 70px 7% 105px;
          }

          .kt-hero h1 {
            font-size: clamp(43px,11vw,65px);
            letter-spacing: -2px;
          }

          .kt-hero-content > p {
            font-size: 15px;
          }

          .kt-hero-bottom {
            left: 7%;
            right: 7%;
            font-size: 8px;
          }

          .kt-section {
            padding: 75px 6%;
          }

          .kt-service-grid {
            gap: 16px;
          }

          .kt-service-image {
            height: 155px;
          }

          .kt-service-body {
            padding: 17px;
          }

          .kt-service-body h3 {
            font-size: 15px;
          }

          .kt-service-body p {
            font-size: 12px;
            min-height: 95px;
          }

          .kt-products-inner {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .kt-product-visual {
            height: 370px;
          }

          .kt-contact-section {
            padding: 70px 7%;
            flex-direction: column;
            align-items: flex-start;
          }

          .kt-contact-dropdown {
            align-self: flex-start;
          }

          .kt-footer-main {
            gap: 35px;
          }
        }

        /* SMALL PHONES */

        @media(max-width: 480px) {
          .kt-brand img {
            width: 135px;
          }

          .kt-shop-button {
            width: 42px;
            height: 42px;
            padding: 0;
            font-size: 0;
            gap: 0;
          }

          .kt-shop-button svg {
            width: 19px;
          }

          .kt-hero {
            min-height: 660px;
            padding: 60px 6% 100px;
          }

          .kt-hero h1 {
            font-size: 43px;
          }

          .kt-hero-content > p {
            font-size: 14px;
          }

          .kt-hero-actions {
            gap: 10px;
          }

          .kt-button {
            padding: 13px 15px;
            font-size: 12px;
          }

          .kt-service-grid {
            grid-template-columns: 1fr;
          }

          .kt-service-image {
            height: 205px;
          }

          .kt-service-body p {
            min-height: auto;
          }

          .kt-product-visual {
            height: 290px;
          }

          .kt-product-chip {
            top: 12px;
            right: 12px;
            font-size: 10px;
          }

          .kt-product-floating {
            left: 12px;
            bottom: 12px;
            padding: 12px;
          }

          .kt-contact-section {
            padding: 55px 6%;
          }

          .kt-dropdown-content {
            left: 0;
            right: auto;
            width: 235px;
          }

          .kt-footer-main {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .kt-footer-bottom {
            flex-direction: column;
            align-items: flex-start;
            justify-content: center;
            padding: 18px 0;
          }

          .kt-hero-bottom .kt-scroll-indicator {
            display: none;
          }
        }

        /* ACCESSIBILITY */

        @media(prefers-reduced-motion: reduce) {
          .kt-website *,
          .kt-website *::before,
          .kt-website *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </div>
  );
}
