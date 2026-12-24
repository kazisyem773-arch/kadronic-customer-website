
import React from 'react';
import {
  Cpu, Printer, Box, Lightbulb, Headset,
  ShoppingBag, Search, ArrowRight, Zap,
  Globe, Code2, CircuitBoard, Radio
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

const technologies = [
  {
    title: 'Electronics',
    subtitle: 'Microcontrollers & Boards',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000&q=85',
    className: 'tech-main'
  },
  {
    title: 'PCB & Sensors',
    subtitle: 'Circuit Design',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=700&q=85',
    className: 'tech-pcb'
  },
  {
    title: '3D Engineering',
    subtitle: 'Design & Printing',
    image: 'https://images.unsplash.com/photo-1631556097152-c39479bbff2c?w=700&q=85',
    className: 'tech-print'
  },
  {
    title: 'Programming',
    subtitle: 'Embedded Systems & IoT',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=700&q=85',
    className: 'tech-code'
  }
];

export default function App() {
  return (
    <div className="website">

      <style>{`
        .innovation-showcase {
          position: relative;
          width: 100%;
          max-width: 600px;
          height: 490px;
          margin: auto;
          perspective: 1000px;
        }

        .tech-visual {
          position: absolute;
          overflow: hidden;
          border-radius: 20px;
          background: #eaf1fa;
          border: 1px solid rgba(75, 125, 190, .22);
          box-shadow: 0 20px 55px rgba(36, 65, 115, .14);
          animation: techFloat 6s ease-in-out infinite;
        }

        .tech-visual img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform .6s ease;
        }

        .tech-visual:hover img {
          transform: scale(1.08);
        }

        .tech-main {
          width: 65%;
          height: 275px;
          top: 75px;
          left: 17%;
          z-index: 2;
          animation-delay: 0s;
        }

        .tech-pcb {
          width: 38%;
          height: 155px;
          top: 0;
          left: 0;
          z-index: 3;
          animation-delay: -2s;
        }

        .tech-print {
          width: 40%;
          height: 160px;
          right: 0;
          top: 245px;
          z-index: 3;
          animation-delay: -3s;
        }

        .tech-code {
          width: 42%;
          height: 150px;
          left: 0;
          bottom: 0;
          z-index: 3;
          animation-delay: -1s;
        }

        .tech-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            0deg,
            rgba(8, 20, 43, .86),
            transparent 75%
          );
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 17px;
          color: white;
        }

        .tech-overlay strong {
          font-size: 15px;
          font-weight: 800;
        }

        .tech-overlay span {
          font-size: 11px;
          margin-top: 4px;
          color: #d5e9ff;
        }

        .tech-orbit {
          position: absolute;
          width: 440px;
          height: 440px;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          border: 1px solid rgba(0, 160, 210, .18);
          border-radius: 50%;
          pointer-events: none;
        }

        .tech-orbit::before,
        .tech-orbit::after {
          content: "";
          position: absolute;
          inset: 25px;
          border: 1px dashed rgba(100, 110, 225, .18);
          border-radius: 50%;
        }

        .tech-orbit::after {
          inset: 55px;
          border-style: solid;
          border-color: rgba(0, 185, 205, .13);
        }

        .tech-label {
          position: absolute;
          z-index: 5;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 16px;
          border-radius: 13px;
          background: rgba(255, 255, 255, .94);
          border: 1px solid rgba(75, 130, 200, .18);
          box-shadow: 0 10px 30px rgba(40, 70, 120, .12);
          color: #263d66;
          font-size: 12px;
          font-weight: 800;
          animation: techFloat 5s ease-in-out infinite;
        }

        .tech-label svg {
          color: #0799bd;
        }

        .label-one {
          top: 25px;
          right: 4%;
        }

        .label-two {
          bottom: 45px;
          right: 8%;
          animation-delay: -2s;
        }

        .label-three {
          bottom: 70px;
          left: 4%;
          animation-delay: -1s;
        }

        @keyframes techFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        @media (max-width: 900px) {
          .innovation-showcase {
            height: 420px;
            max-width: 500px;
          }

          .tech-orbit {
            width: 360px;
            height: 360px;
          }
        }

        @media (max-width: 600px) {
          .innovation-showcase {
            height: 350px;
            margin-top: 35px;
          }

          .tech-main {
            height: 205px;
            top: 65px;
          }

          .tech-pcb {
            height: 115px;
          }

          .tech-print {
            height: 115px;
            top: 195px;
          }

          .tech-code {
            height: 110px;
          }

          .tech-orbit {
            width: 290px;
            height: 290px;
          }

          .tech-label {
            padding: 9px 11px;
            font-size: 10px;
          }

          .tech-overlay {
            padding: 10px;
          }

          .tech-overlay strong {
            font-size: 12px;
          }

          .tech-overlay span {
            font-size: 9px;
          }

          .label-one {
            right: 0;
          }
        }

        .services .service-card {
          height: 100%;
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

          <div className="innovation-showcase">

            <div className="tech-orbit"></div>

            {technologies.map((tech) => (
              <div className={`tech-visual ${tech.className}`} key={tech.title}>
                <img src={tech.image} alt={tech.title} />
                <div className="tech-overlay">
                  <strong>{tech.title}</strong>
                  <span>{tech.subtitle}</span>
                </div>
              </div>
            ))}

            <div className="tech-label label-one">
              <Cpu size={17} />
              MICROCONTROLLERS
            </div>

            <div className="tech-label label-two">
              <CircuitBoard size={17} />
              PCB DESIGN
            </div>

            <div className="tech-label label-three">
              <Radio size={17} />
              IoT & SENSORS
            </div>

          </div>

        </section>

        <section className="services section" id="services">
          <div className="section-heading">
            <span className="eyebrow">WHAT WE DO</span>
            <h2>Our Services</h2>
            <p>
              Complete solutions for makers, students and innovators.
            </p>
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
              <p>
                Find the components and materials for your next project.
              </p>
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
          <a
            href="https://wa.me/918050111705"
            target="_blank"
            rel="noreferrer"
          >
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
