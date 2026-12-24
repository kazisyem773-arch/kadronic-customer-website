
import React, { useEffect, useState } from 'react';
import {
  Cpu,
  Printer,
  Box,
  Headset,
  ShoppingBag,
  ArrowRight,
  Globe,
  Code2,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Mail,
  Layers,
  Lightbulb
} from 'lucide-react';

// HERO SLIDESHOW IMAGES
const slides = [
  {
    title: '3D Printing',
    subtitle: 'From digital designs to real-world creations.',
    image: 'https://images.unsplash.com/photo-1631556097152-c39479bbff2c?w=1800&q=90',
    tag: 'ADDITIVE MANUFACTURING',
    icon: Printer
  },
  {
    title: 'Programming & IoT',
    subtitle: 'Microcontrollers, embedded systems and intelligent solutions.',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1800&q=90',
    tag: 'SMART TECHNOLOGY',
    icon: Code2
  },
  {
    title: 'Technical Consultation',
    subtitle: 'Technical guidance, digital collaboration and engineering support.',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1800&q=90',
    tag: 'TECHNICAL SUPPORT',
    icon: Headset
  },
  {
    title: 'Online Store',
    subtitle: 'Explore electronic components, sensors and development boards.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1800&q=90',
    tag: 'ELECTRONICS SHOPPING',
    icon: ShoppingBag
  },
  {
    title: 'Website Development',
    subtitle: 'Modern websites and digital experiences for your business.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1800&q=90',
    tag: 'DIGITAL SOLUTIONS',
    icon: Globe
  }
];

// SERVICES SECTION IMAGES
const services = [
  {
    icon: Cpu,
    title: 'Electronics & Components',
    description: 'Microcontrollers, sensors, development boards and electronic components.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=90'
  },
  {
    icon: Printer,
    title: '3D Printing',
    description: 'Custom printed models, functional parts and engineering prototypes.',
    image: 'https://images.unsplash.com/photo-1631556097152-c39479bbff2c?w=900&q=90'
  },
  {
    icon: Box,
    title: '3D Designing',
    description: 'Professional CAD modelling and product design for your ideas.',
    image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=900&q=90'
  },
  {
    icon: Code2,
    title: 'Programming & IoT',
    description: 'Embedded programming, microcontrollers and connected solutions.',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=900&q=90'
  },
  {
    icon: Headset,
    title: 'Technical Consultation',
    description: 'Practical technical guidance for electronics and engineering projects.',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=900&q=90'
  },
  {
    icon: Globe,
    title: 'Website Development',
    description: 'Professional websites and digital solutions for businesses.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=90'
  },
  {
    icon: ShoppingBag,
    title: 'Online Store',
    description: 'Shop electronic components, sensors, modules and maker essentials.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&q=90'
  },
  {
    icon: Lightbulb,
    title: 'Prototyping',
    description: 'Turn concepts into practical prototypes and innovative solutions.',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900&q=90'
  }
];

function ContactOptions() {
  return (
    <details className="kt-contact-dropdown">
      <summary className="kt-button kt-button-primary">
        Contact Us <ArrowRight size={18} />
      </summary>

      <div className="kt-dropdown-content">
        <a
          href="https://wa.me/918050111705"
          target="_blank"
          rel="noreferrer"
        >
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

  return (
    <header className="kt-header">
      <a href="#home" className="kt-brand">
        <img src="/kad%20logo.png" alt="KADRONIC Technologies" />
      </a>

      <nav className={`kt-nav ${menuOpen ? 'kt-nav-open' : ''}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
        <a href="#products" onClick={() => setMenuOpen(false)}>Products</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </nav>

      <a href="#products" className="kt-shop-button">
        <ShoppingBag size={18} />
        Shop Now
      </a>

      <button
        className="kt-mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const current = slides[active];
  const Icon = current.icon;

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((previous) => (previous + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const previous = () => {
    setActive((value) => (value - 1 + slides.length) % slides.length);
  };

  const next = () => {
    setActive((value) => (value + 1) % slides.length);
  };

  return (
    <div className="kt-slideshow">
      <div className="kt-slide-image" key={current.image}>
        <img src={current.image} alt={current.title} />
      </div>

      <div className="kt-slide-shade" />

      <div className="kt-slide-content">
        <div className="kt-slide-tag">
          <Icon size={15} />
          {current.tag}
        </div>

        <h2>{current.title}</h2>
        <p>{current.subtitle}</p>
      </div>

      <div className="kt-slide-controls">
        <button onClick={previous} aria-label="Previous slide">
          <ChevronLeft size={20} />
        </button>

        <div className="kt-slide-dots">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              className={index === active ? 'active' : ''}
              onClick={() => setActive(index)}
              aria-label={`Show ${slide.title}`}
            />
          ))}
        </div>

        <button onClick={next} aria-label="Next slide">
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="kt-slide-counter">
        {String(active + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="kt-hero" id="home">
      <div className="kt-hero-background" />

      <div className="kt-hero-inner">
        <div className="kt-hero-content">
          <div className="kt-hero-label">
            <span className="kt-live-dot" />
            ELECTRONICS & INNOVATION
          </div>

          <h1>
            Turning Ideas
            <br />
            Into <span>Innovation.</span>
          </h1>

          <p>
            From electronic components and intelligent programming
            to 3D engineering, prototyping and digital solutions —
            we help transform ideas into reality.
          </p>

          <div className="kt-hero-actions">
            <a href="#services" className="kt-button kt-button-primary">
              Explore Services <ArrowRight size={18} />
            </a>

            <a href="#products" className="kt-button kt-button-secondary">
              <ShoppingBag size={18} /> Explore Store
            </a>
          </div>

          <div className="kt-hero-features">
            <span><Cpu size={17} /> Electronics</span>
            <span><Printer size={17} /> 3D Printing</span>
            <span><Code2 size={17} /> Programming</span>
          </div>
        </div>

        <HeroSlideshow />
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="kt-section kt-services" id="services">
      <div className="kt-section-heading">
        <span className="kt-eyebrow">WHAT WE DO</span>
        <h2>Technology Meets <span>Creativity.</span></h2>
        <p>
          Engineering, electronics and digital solutions
          for makers, students, businesses and innovators.
        </p>
      </div>

      <div className="kt-service-grid">
        {services.map(({ icon: Icon, title, description, image }, index) => (
          <article className="kt-service-card" key={title}>
            <div className="kt-service-image">
              <img src={image} alt={title} loading="lazy" />

              <span className="kt-service-number">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div className="kt-service-image-icon">
                <Icon size={22} />
              </div>
            </div>

            <div className="kt-service-body">
              <h3>{title}</h3>
              <p>{description}</p>

              <a href="#contact" className="kt-service-link">
                Enquire Now <ArrowRight size={16} />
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
    <section className="kt-products" id="products">
      <div className="kt-products-inner">
        <div className="kt-products-copy">
          <span className="kt-eyebrow">KADRONIC ONLINE STORE</span>

          <h2>Everything You Need to <span>Build.</span></h2>

          <p>
            Discover electronic components, microcontrollers,
            sensors, development boards and accessories for
            your next innovation.
          </p>

          <a href="#contact" className="kt-button kt-button-primary">
            Explore Products <ArrowRight size={18} />
          </a>
        </div>

        <div className="kt-store-visual">
          <img
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&q=90"
            alt="Online shopping and checkout"
            loading="lazy"
          />

          <div className="kt-store-cart">
            <ShoppingBag size={23} />
            <div>
              <strong>Electronics Store</strong>
              <small>Components • Sensors • Modules</small>
            </div>
          </div>

          <div className="kt-store-chip">
            <Cpu size={18} /> Technology Essentials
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
        <Layers size={170} strokeWidth={0.6} />
      </div>

      <div className="kt-contact-copy">
        <span className="kt-eyebrow">HAVE A PROJECT IN MIND?</span>

        <h2>Your Next Idea Starts <span>Here.</span></h2>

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
        </div>

        <div className="kt-footer-links">
          <strong>Explore</strong>
          <a href="#home">Home</a>
          <a href="#services">Our Services</a>
          <a href="#products">Online Store</a>
          <a href="#contact">Contact</a>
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
          © {new Date().getFullYear()} KADRONIC Technologies. All rights reserved.
        </span>
        <span>TURNING IDEAS INTO INNOVATION.</span>
      </div>
    </footer>
  );
}

export default function App() {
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
