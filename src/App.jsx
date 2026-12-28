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
    image: '/services/electronics.png'
  },
  {
    icon: Code2,
    number: '04',
    title: 'Programming & IoT',
    description: 'Embedded systems, microcontroller programming, automation and connected solutions.',
    image: '/services/programming.png'

  },
  {

    icon: Box,
    number: '03',
    title: '3D Designing',
    description: 'Professional CAD modelling, mechanical design and product development for your ideas.',
    image: '/services/designing.png'
  },
  {
    icon: Printer,
    number: '02',
    title: '3D Printing',
    description: 'Custom 3D printed parts, functional components, models and engineering prototypes.',
    image: '/services/3d-printing.png'
  },
  {
    icon: Lightbulb,
    number: '08',
    title: 'Prototyping',
    description: 'Transform concepts into practical prototypes through engineering and creative development.',
    image: '/services/prototyping.png'
  },
  {
    icon: Globe,
    number: '06',
    title: 'Website Development',
    description: 'Modern, responsive websites and digital solutions for businesses and projects.',
    image: '/services/websites.png'
  },
  {
    icon: Headset,
    number: '05',
    title: 'Technical Consultation',
    description: 'Technical guidance, digital collaboration and engineering support for your projects.',
    image: '/services/technical-consultant.png'

  },
  {
    icon: ShoppingBag,
    number: '07',
    title: 'Online Store',
    description: 'Explore electronic components, development boards, sensors and maker essentials.',
    image: '/services/online-store.png'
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
  const [cartCount, setCartCount] = useState(() => {
  try {
    const cart = JSON.parse(
      localStorage.getItem('kadronic-shop-cart') || '[]'
    );

    return Array.isArray(cart)
      ? cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0)
      : 0;
  } catch {
    return 0;
  }
});
useEffect(() => {
  const updateCartCount = () => {
    try {
      const cart = JSON.parse(
        localStorage.getItem('kadronic-shop-cart') || '[]'
      );

      setCartCount(
        Array.isArray(cart)
          ? cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0)
          : 0
      );
    } catch {
      setCartCount(0);
    }
  };

  window.addEventListener('storage', updateCartCount);
  window.addEventListener('kadronic-cart-updated', updateCartCount);

  return () => {
    window.removeEventListener('storage', updateCartCount);
    window.removeEventListener('kadronic-cart-updated', updateCartCount);
  };
}, []);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="kt-header">
      <a href="#home" className="kt-brand" onClick={closeMenu}>
        <img src="/kad%20logo.png" alt="KADRONIC Technologies" />
      </a>

      <nav className={`kt-nav ${menuOpen ? 'kt-nav-open' : ''}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#products" onClick={closeMenu}>Products</a>
        <a href="#services" onClick={closeMenu}>Services</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </nav>

<a href="/shop" className="kt-shop-button">
  <ShoppingBag size={18} />
  Shop Now
</a>

<a href="/shop?cart=open" className="kt-home-cart-button">
  <ShoppingCart size={20} />
  Cart
  {cartCount > 0 && (
    <span className="kt-home-cart-count">{cartCount}</span>
  )}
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
  <img
    src="/kadronic-hero-chip.png"
    alt="KADRONIC Technologies electronic processor"
  />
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
          Engineering Ideas Into <span>Reality.</span>
        </h2>

        <p>
          Explore our engineering, technology and digital services
          designed to turn your ideas into practical solutions.
        </p>
      </div>

      <div className="kt-service-grid">
        {services.map(({ icon: Icon, number, title, description, image }) => {
          const openInventory = [
            'Online Store',
            'Electronics & Components'
          ].includes(title);

          const destination = openInventory ? '/shop' : '#contact';

          return (
            <article className="kt-service-card" key={title}>
              <div className="kt-service-image">
                <img
                  src={image}
                  alt={title}
                  loading="lazy"
                  onError={(event) => handleImageError(event, title)}
                />

                <span className="kt-service-number">
                  {number}
                </span>

                <span className="kt-service-image-icon">
                  <Icon size={21} />
                </span>
              </div>

              <div className="kt-service-body">
                <h3>{title}</h3>

                <p>{description}</p>

                <a
                  href={destination}
                  className="kt-service-link"
                  onClick={(event) => {
                    if (openInventory) {
                      event.preventDefault();
                      window.location.href = '/shop';
                    }
                  }}
                >
                  Explore Service <ArrowRight size={15} />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ONLINE STORE PROMOTION */

function Products() {
  return (
    <section className="kt-section kt-products" id="products">
     <div className="kt-products-inner">

        <div className="kt-products-copy">
          <div className="kt-store-label">
            <span className="kt-store-label-dot" />
            KADRONIC TECHNOLOGIES / ONLINE STORE
          </div>

          <h2>
            Ideas Need
            <span> The Right Tools.</span>
          </h2>

          <p>
            Discover quality electronic components, sensors,
            microcontrollers and development boards. Everything
            you need to take your next project from concept
            to creation.
          </p>

          <a href="/shop" className="kt-store-cta">
            <span>EXPLORE THE STORE</span>
            <ArrowRight size={19} />
          </a>

          <div className="kt-store-note">
            <CheckCircle2 size={15} />
            <span>BUILT FOR MAKERS. READY FOR INNOVATION.</span>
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


        /* HERO */

            .kt-hero {
          width: 100%;
          min-height: 690px;
          position: relative;
          isolation: isolate;
          display: flex;
          align-items: center;
          padding: 90px 9% 115px;
          overflow: hidden;
          box-sizing: border-box;
          background: #07162a;
          color: white;
        }

        .kt-video-background {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          width: 100vw;
          height: 100%;
          transform: translateX(-50%);
          z-index: -3;
          background: #07162a;
          overflow: hidden;
        }

        .kt-video-background img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center center;
        }

        .kt-hero-overlay {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          width: 100vw;
          transform: translateX(-50%);
          z-index: -2;
          background:
            linear-gradient(
              90deg,
              rgba(5, 16, 34, 0.65) 0%,
              rgba(5, 16, 34, 0.55) 60%,
              rgba(5, 16, 34, 0.45) 100%
            ),
            linear-gradient(
              0deg,
              rgba(5, 16, 34, 0.45),
              rgba(5, 16, 34, 0.10)
            );
        }

        .kt-hero-grid {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          width: 100vw;
          transform: translateX(-50%);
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
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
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
          color: rgba(235,244,255,.88);
          font-size: 17px;
          line-height: 1.9;
        }

        .kt-hero-actions {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          margin-top: 34px;
          width: auto;
        }

        .kt-hero-actions .kt-button {
          width: auto;
          flex: 0 0 auto;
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

      
        /* ONLINE STORE */

      .kt-products {
  position: relative;
  overflow: hidden;
  min-height: 620px;
  background:
    linear-gradient(
      90deg,
      rgba(5, 19, 34, .88) 0%,
      rgba(5, 19, 34, .68) 48%,
      rgba(5, 19, 34, .20) 100%
    ),
    url('/kadronic-inventory-showcase.png') center center / cover no-repeat;
  border-top: 1px solid #e7edf2;
  border-bottom: 1px solid #e7edf2;
}
.kt-products-inner {
  position: relative;
  max-width: 1400px;
  min-height: 620px;
  margin: auto;
  padding: 90px 6%;
  display: flex;
  align-items: center;
}

        .kt-products-copy {
          position: relative;
          z-index: 2;
          max-width: 560px;
        }

.kt-store-label {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  color: #75e2e8;
  font-size: 10px;
  font-weight: 850;
  letter-spacing: 2px;
}
        .kt-store-label-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #0ba9b5;
          box-shadow: 0 0 0 5px rgba(11,169,181,.11);
        }

.kt-products-copy h2 {
  margin: 25px 0 20px;
  color: #ffffff;
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(39px,4.5vw,61px);
  line-height: 1.08;
  letter-spacing: -2.8px;
  font-weight: 700;
}

.kt-products-copy h2 span {
  display: block;
  color: #69dce5;
  background: none;
  -webkit-text-fill-color: initial;
}
.kt-products-copy > p {
  max-width: 475px;
  margin: 0;
  color: rgba(255,255,255,.84);
  font-size: 14px;
  line-height: 1.95;
}

        .kt-store-categories {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0 22px;
          margin: 28px 0 30px;
          border-top: 1px solid #dfe7ec;
        }

        .kt-store-categories > div {
          display: flex;
          align-items: center;
          gap: 12px;
          min-height: 48px;
          border-bottom: 1px solid #dfe7ec;
        }

        .kt-store-categories span {
          color: #0b9ca9;
          font-size: 10px;
          font-weight: 850;
        }

        .kt-store-categories strong {
          color: #344c5e;
          font-size: 11px;
          font-weight: 750;
        }

        .kt-store-cta {
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          gap: 35px;
          min-height: 56px;
          padding: 0 21px;
          color: white;
          background: #142f43;
          border: 1px solid #142f43;
          border-radius: 5px;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 1.4px;
          box-shadow: 0 10px 24px rgba(20,47,67,.13);
          transition: background .25s,transform .25s,box-shadow .25s;
        }

        .kt-store-cta svg {
          color: #69dce0;
          transition: transform .25s;
        }

        .kt-store-cta:hover {
          background: #078f9c;
          border-color: #078f9c;
          transform: translateY(-3px);
          box-shadow: 0 14px 28px rgba(7,143,156,.2);
        }

        .kt-store-cta:hover svg {
          transform: translateX(5px);
        }

.kt-store-note {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 23px;
  color: rgba(255,255,255,.75);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1.2px;
}
        .kt-store-note svg {
          color: #0aa69d;
        }

        /* STORE IMAGE */

        .kt-product-visual {
         height: 100%;
         min-height: 560px;
          min-width: 0;
          position: relative;
          overflow: hidden;
          isolation: isolate;
          background: #10283b;
          border-radius: 4px 24px 4px 24px;
          box-shadow: 0 25px 60px rgba(20,45,65,.17);
        }

        .kt-product-visual > img {
          position: absolute;
          inset: 0;
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform .8s ease;
        }

        .kt-product-visual:hover > img {
          transform: scale(1.045);
        }

        .kt-product-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background:
            linear-gradient(180deg,rgba(7,23,37,.42),transparent 38%),
            linear-gradient(0deg,rgba(5,18,32,.88),transparent 70%);
        }

        .kt-store-image-top {
          position: absolute;
          top: 23px;
          left: 24px;
          right: 24px;
          z-index: 2;
          display: flex;
          justify-content: space-between;
          gap: 10px;
          color: rgba(255,255,255,.86);
          font-size: 9px;
          font-weight: 850;
          letter-spacing: 1.5px;
        }

        .kt-product-chip {
          position: absolute;
          top: 65px;
          right: 23px;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 12px 15px;
          color: white;
          border: 1px solid rgba(255,255,255,.25);
          border-radius: 5px;
          background: rgba(13,32,49,.72);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          font-size: 9px;
          font-weight: 850;
          letter-spacing: 1px;
        }

        .kt-product-chip svg {
          color: #67dce5;
        }

        .kt-product-floating {
          position: absolute;
          z-index: 2;
          left: 23px;
          right: 23px;
          bottom: 24px;
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 17px;
          color: #1c3447;
          background: rgba(255,255,255,.96);
          border: 1px solid rgba(255,255,255,.8);
          border-radius: 8px;
          box-shadow: 0 15px 35px rgba(0,0,0,.16);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        .kt-store-cart-icon {
          width: 45px;
          height: 45px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          color: white;
          background: linear-gradient(135deg,#079ca9,#386c9d);
          border-radius: 6px;
        }

        .kt-product-floating > span {
          flex: 1;
          min-width: 0;
        }

        .kt-product-floating strong,
        .kt-product-floating small {
          display: block;
        }

        .kt-product-floating strong {
          color: #1a3448;
          font-size: 13px;
          font-weight: 850;
        }

        .kt-product-floating small {
          margin-top: 5px;
          color: #7c8d99;
          font-size: 10px;
        }

        .kt-product-floating > svg {
          flex-shrink: 0;
          color: #079da8;
        }

        .kt-store-image-index {
          position: absolute;
          z-index: 2;
          right: 10px;
          top: 50%;
          color: rgba(255,255,255,.65);
          font-size: 9px;
          font-weight: 850;
          letter-spacing: 2px;
          writing-mode: vertical-rl;
        }

        /* BOTTOM SIGNATURE */

        .kt-store-bottom {
          max-width: 1400px;
          margin: 34px auto 0;
          padding-top: 19px;
          border-top: 1px solid #dfe7ec;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          color: #8796a1;
          font-size: 9px;
          font-weight: 850;
          letter-spacing: 1.5px;
        }

        .kt-store-bottom i {
          color: #0b9fab;
          font-style: normal;
          padding: 0 5px;
        }

        /* TABLET */

@media(max-width: 1150px) {
  .kt-products-inner {
    gap: 35px;
          }

          .kt-product-visual {
            height: 400px;
          }

          .kt-products-copy h2 {
            font-size: clamp(36px,4.5vw,52px);
          }
        }

        /* MOBILE */

@media(max-width: 760px) {
  .kt-video-background img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center center;
  }

  .kt-products-inner {
    grid-template-columns: 1fr;
    gap: 35px;
  }

          .kt-products-copy h2 {
            font-size: clamp(40px,9vw,55px);
          }

          .kt-product-visual {
            height: 370px;
          }

          .kt-hero-actions {
    display: flex;
    flex-direction: row;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
    width: auto;
    margin-top: 34px;
  }

  .kt-hero-actions .kt-button {
    width: auto;
    min-height: 50px;
    justify-content: center;
  }
}

        @media(max-width: 480px) {
          .kt-store-label {
            font-size: 8px;
            letter-spacing: 1.3px;
          }

          .kt-products-copy h2 {
            font-size: 39px;
            letter-spacing: -1.8px;
          }

          .kt-products-copy > p {
            font-size: 13px;
          }

          .kt-store-categories {
            gap: 0 12px;
          }

          .kt-store-categories strong {
            font-size: 10px;
          }

          .kt-product-visual {
            height: 290px;
            border-radius: 4px 17px 4px 17px;
          }

          .kt-store-image-top {
            left: 14px;
            right: 14px;
            top: 16px;
            font-size: 7px;
          }

          .kt-product-chip {
            top: 48px;
            right: 12px;
            padding: 9px 10px;
            font-size: 8px;
          }

          .kt-product-floating {
            left: 12px;
            right: 12px;
            bottom: 13px;
            padding: 12px;
            gap: 10px;
          }

          .kt-store-cart-icon {
            width: 38px;
            height: 38px;
          }

          .kt-product-floating strong {
            font-size: 11px;
          }

          .kt-product-floating small {
            font-size: 9px;
          }

          .kt-store-bottom {
            font-size: 8px;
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

.kt-home-cart-button {
  margin-left: 0;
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
            height: 310px;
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

.kt-shop-button,
.kt-home-cart-button {
  width: 42px;
  height: 42px;
  padding: 0;
  font-size: 0;
  gap: 0;
  margin-left: 0;
}

.kt-shop-button {
  margin-left: auto;
}

.kt-shop-button svg,
.kt-home-cart-button svg {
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
            height: 270px;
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

  
/* =====================================
   KADRONIC — MOBILE HERO RESPONSIVE FIX
===================================== */


/* =====================================
   KADRONIC — MOBILE RESPONSIVE
===================================== */

@media (max-width: 760px) {

  .kt-hero {
    width: 100%;
    min-height: 650px;
    height: auto;
    padding: 105px 22px 100px;
    align-items: center;
    overflow: hidden;
  }

  .kt-video-background {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    transform: none;
  }

  .kt-video-background img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center center;
  }

  .kt-hero-overlay,
  .kt-hero-grid {
    width: 100%;
    left: 0;
    transform: none;
  }

  .kt-hero-content {
    width: 100%;
    max-width: 100%;
    position: relative;
    z-index: 2;
  }

  .kt-hero h1 {
    font-size: clamp(38px, 10vw, 54px);
    line-height: 1.12;
    letter-spacing: -1.8px;
    margin-bottom: 18px;
    overflow-wrap: break-word;
  }

  .kt-hero-content > p {
    max-width: 100%;
    font-size: 14px;
    line-height: 1.75;
    margin-top: 12px;
  }

  .kt-hero-actions {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    width: 100%;
    margin-top: 27px;
  }

  .kt-hero-actions .kt-button {
    width: auto;
    min-width: 190px;
    min-height: 50px;
    justify-content: center;
    text-align: center;
    box-sizing: border-box;
  }

  .kt-hero-bottom {
    left: 22px;
    right: 22px;
    bottom: 20px;
    gap: 12px;
    flex-wrap: wrap;
    font-size: 8px;
    letter-spacing: 1px;
  }

  .kt-scroll-indicator {
    font-size: 8px;
  }

  .kt-hero-grid {
    background-size: 42px 42px;
  }
}

/* =====================================
   SMALL MOBILE SCREENS
===================================== */

@media (max-width: 380px) {

  .kt-hero {
    min-height: 620px;
    padding-left: 17px;
    padding-right: 17px;
  }

  .kt-hero h1 {
    font-size: 36px;
    letter-spacing: -1.3px;
  }

  .kt-hero-content > p {
    font-size: 13px;
  }

  .kt-hero-actions .kt-button {
    min-width: 175px;
  }

  .kt-hero-bottom {
    left: 17px;
    right: 17px;
    font-size: 7px;
  }
}
/* DESKTOP — REDUCE SHOP AND CART GAP */

/* DESKTOP — KEEP SHOP AND CART TOGETHER */

@media (min-width: 761px) {
  .kt-header {
    display: flex;
    justify-content: flex-start !important;
    gap: 0;
  }

.kt-nav {
  margin-left: auto !important;
  margin-right: auto !important;
}

  .kt-shop-button {
    margin-left: 24px !important;
  }

  .kt-home-cart-button {
    margin-left: 12px !important;
  }
}

/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
  .kt-website *,
  .kt-website *::before,
  .kt-website *::after {
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
}
/* CART BUTTON — MATCH SHOP NOW */
.kt-home-cart-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 13px;
  background: #2563eb;
  color: #ffffff;
  border: 1px solid #2563eb;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  position: relative;
}
.kt-home-cart-count {
  position: absolute;
  top: -8px;
  right: -8px;
  min-width: 19px;
  height: 19px;
  padding: 0 4px;
  border-radius: 20px;
  display: grid;
  place-items: center;
  background: #ffb547;
  color: #10213c;
  border: 2px solid #2563eb;
  font-size: 10px;
  font-weight: 900;
  line-height: 1;
}
`}</style>
    </div>
  );
}
