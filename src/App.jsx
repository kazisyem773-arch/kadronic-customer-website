
import React, { useEffect, useState } from 'react';
import {
  Cpu, Printer, Box, Lightbulb, Headset,
  ShoppingBag, Search, ArrowRight, Zap,
  Globe, Code2, ChevronLeft, ChevronRight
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
  },
  {
    icon: Globe,
    title: 'Website Development',
    description: 'Professional websites and digital solutions for your business.'
  }
];

const slides = [
  {
    category: 'ELECTRONICS & PCB',
    title: 'From Circuit to Creation.',
    description: 'PCB assembly, soldering, microcontrollers and electronic development.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=90',
    icon: Cpu
  },
  {
    category: '3D PRINTING & PROTOTYPING',
    title: 'Ideas Take Shape.',
    description: 'Transform digital designs into real-world parts and prototypes.',
    image: 'https://images.unsplash.com/photo-1612698093158-b4a8e9e9f8e9?w=1600&q=90',
    icon: Printer
  },
  {
    category: 'TECHNICAL CONSULTATION',
    title: 'Engineering Your Next Step.',
    description: 'Get technical guidance for electronics, product development and engineering projects.',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1600&q=90',
    icon: Headset
  },
  {
    category: 'PROGRAMMING & EMBEDDED SYSTEMS',
    title: 'Bringing Technology to Life.',
    description: 'Embedded programming, IoT, automation and intelligent electronic solutions.',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1600&q=90',
    icon: Code2
  },
  {
    category: 'ONLINE STORE',
    title: 'Technology at Your Fingertips.',
    description: 'Explore electronic components, development boards, sensors and maker essentials.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600&q=90',
    icon: ShoppingBag
  }
];

function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      setActive(current => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [paused]);

  const next = () => setActive(current => (current + 1) % slides.length);
  const previous = () => setActive(current => (current - 1 + slides.length) % slides.length);

  const slide = slides[active];
  const SlideIcon = slide.icon;

  return (
    <div
      className="kad-slideshow"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((item, index) => (
        <div
          key={item.title}
          className={`kad-slide-image ${index === active ? 'active' : ''}`}
          style={{ backgroundImage: `url("${item.image}")` }}
          aria-hidden={index !== active}
        />
      ))}

      <div className="kad-slide-shade" />

      <div className="kad-slide-content" key={active}>
        <span className="kad-slide-category">
          <SlideIcon size={17} />
          {slide.category}
        </span>

        <h2>{slide.title}</h2>
        <p>{slide.description}</p>

        <a href="#services" className="kad-slide-button">
          Discover What We Do <ArrowRight size={18} />
        </a>
      </div>

      <div className="kad-slide-controls">
        <button onClick={previous} aria-label="Previous slide">
          <ChevronLeft size={21} />
        </button>

        <div className="kad-slide-dots">
          {slides.map((item, index) => (
            <button
              key={item.title}
              className={index === active ? 'selected' : ''}
              onClick={() => setActive(index)}
              aria-label={`Show slide ${index + 1}`}
            />
          ))}
        </div>

        <button onClick={next} aria-label="Next slide">
          <ChevronRight size={21} />
        </button>
      </div>

      <div className="kad-slide-counter">
        0{active + 1} <span>/ 0{slides.length}</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="website">

      <style>{`
        .hero {
          display: grid !important;
          grid-template-columns: 0.9fr 1.1fr;
          align-items: center;
          gap: 45px;
          min-height: 650px;
          padding: 65px 7%;
        }

        .hero-content {
          position: relative;
          z-index: 2;
        }

        .kad-slideshow {
          position: relative;
          width: 100%;
          height: 460px;
          overflow: hidden;
          border-radius: 25px;
          background: #14243a;
          box-shadow: 0 25px 65px rgba(25, 50, 90, .18);
          isolation: isolate;
        }

        .kad-slide-image {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          opacity: 0;
          transform: scale(1.06);
          transition: opacity 1s ease, transform 6s ease;
        }

        .kad-slide-image.active {
          opacity: 1;
          transform: scale(1);
        }

        .kad-slide-shade {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(8, 19, 38, .88) 0%,
            rgba(8, 19, 38, .56) 52%,
            rgba(8, 19, 38, .08) 100%
          );
          z-index: 1;
        }

        .kad-slide-content {
          position: absolute;
          z-index: 2;
          left: 8%;
          bottom: 20%;
          max-width: 440px;
          color: white;
          animation: kadSlideText .7s ease both;
        }

        @keyframes kadSlideText {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .kad-slide-category {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #8cecff;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .kad-slide-content h2 {
          color: white !important;
          font-size: clamp(29px, 3.2vw, 43px);
          line-height: 1.12;
          margin: 22px 0 15px;
          font-weight: 800;
        }

        .kad-slide-content p {
          color: rgba(255,255,255,.84) !important;
          font-size: 15px;
          line-height: 1.8;
          max-width: 390px;
        }

        .kad-slide-button {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-top: 22px;
          padding: 13px 19px;
          border-radius: 10px;
          color: white !important;
          text-decoration: none;
          font-weight: 700;
          background: linear-gradient(100deg, #00a9c7, #526de5);
          transition: transform .25s ease;
        }

        .kad-slide-button:hover {
          transform: translateY(-3px);
        }

        .kad-slide-controls {
          position: absolute;
          z-index: 3;
          bottom: 25px;
          left: 8%;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .kad-slide-controls > button {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          color: white;
          background: rgba(255,255,255,.16);
          border: 1px solid rgba(255,255,255,.35);
          cursor: pointer;
        }

        .kad-slide-dots {
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .kad-slide-dots button {
          width: 8px;
          height: 8px;
          padding: 0;
          border: 0;
          border-radius: 20px;
          background: rgba(255,255,255,.55);
          cursor: pointer;
          transition: width .3s ease, background .3s ease;
        }

        .kad-slide-dots button.selected {
          width: 25px;
          background: #75e4f5;
        }

        .kad-slide-counter {
          position: absolute;
          z-index: 3;
          bottom: 32px;
          right: 8%;
          color: white;
          font-size: 13px;
          font-weight: 800;
        }

        .kad-slide-counter span {
          color: rgba(255,255,255,.55);
        }

        @media (max-width: 900px) {
          .hero {
            grid-template-columns: 1fr;
            gap: 35px;
            padding: 55px 6%;
          }

          .kad-slideshow {
            height: 420px;
          }
        }

        @media (max-width: 600px) {
          .hero {
            padding: 45px 5%;
          }

          .kad-slideshow {
            height: 370px;
            border-radius: 18px;
          }

          .kad-slide-content {
            left: 7%;
            right: 7%;
            bottom: 22%;
          }

          .kad-slide-content h2 {
            font-size: 29px;
          }

          .kad-slide-content p {
            font-size: 13px;
          }

          .kad-slide-controls {
            left: 7%;
            bottom: 20px;
          }

          .kad-slide-counter {
            bottom: 31px;
            right: 7%;
          }
        }
      `}</style>

      <header className="navbar">
        <a href="#home" className="brand">
          <img
            src="/kad%20logo.png"
            alt="KADRONIC Technologies"
            className="brand-logo"
          />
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
              Your destination for electronics, microcontrollers,
              PCB design, programming, 3D engineering and
              innovative technical solutions.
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

          <HeroSlideshow />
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
                  <span className="service-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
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

          <details className="contact-options">
            <summary className="contact-trigger">
              Contact Us <ArrowRight size={18} />
            </summary>

            <div className="contact-menu">
              <a
                href="https://wa.me/918050111705"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
              <a href="mailto:customerservice.kadronictech@gmail.com">
                Email Us
              </a>
            </div>
          </details>
        </section>
      </main>

      <footer>
        <img
          src="/kad%20logo.png"
          alt="KADRONIC Technologies"
          className="footer-logo"
        />
        <p>Turning Ideas Into Innovation.</p>

        <div className="footer-contact">
          <a href="https://wa.me/918050111705" target="_blank" rel="noreferrer">
            WhatsApp: +91 8050111705
          </a>
          <a href="mailto:customerservice.kadronictech@gmail.com">
            customerservice.kadronictech@gmail.com
          </a>
          <span>Instagram: Kadronic Technologies</span>
        </div>

        <small>
          © {new Date().getFullYear()} KADRONIC Technologies.
          All rights reserved.
        </small>
      </footer>
    </div>
  );
}
