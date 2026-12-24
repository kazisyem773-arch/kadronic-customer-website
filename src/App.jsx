
import React, { useEffect, useState } from 'react';
import {
  Cpu, Printer, Box, Lightbulb, Headset,
  ShoppingBag, Search, ArrowRight, Zap,
  Globe, Code2, CircuitBoard, Menu, X,
  ChevronRight, MessageCircle, Mail, Layers,
  Wrench, Radio
} from 'lucide-react';

const services = [
  {
    icon: Cpu,
    number: '01',
    title: 'Electronics & Components',
    description: 'Microcontrollers, sensors, development boards and electronic components for your next project.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=85'
  },
  {
    icon: CircuitBoard,
    number: '02',
    title: 'PCB Design & Assembly',
    description: 'Circuit development, PCB design, soldering and electronic assembly solutions.',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900&q=85'
  },
  {
    icon: Printer,
    number: '03',
    title: '3D Printing',
    description: 'Custom 3D printed parts, functional components, models and engineering prototypes.',
    image: 'https://images.unsplash.com/photo-1631556097152-c39479bbff2c?w=900&q=85'
  },
  {
    icon: Box,
    number: '04',
    title: '3D Designing',
    description: 'Professional CAD modelling and product design to bring your concepts to life.',
    image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=900&q=85'
  },
  {
    icon: Code2,
    number: '05',
    title: 'Programming & IoT',
    description: 'Embedded systems, microcontroller programming, automation and connected solutions.',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=900&q=85'
  },
  {
    icon: Headset,
    number: '06',
    title: 'Technical Consultation',
    description: 'Practical technical guidance for electronics, engineering and product development.',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=900&q=85'
  },
  {
    icon: Globe,
    number: '07',
    title: 'Website Development',
    description: 'Professional websites and digital solutions for businesses and projects.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&q=85'
  },
  {
    icon: ShoppingBag,
    number: '08',
    title: 'Online Store',
    description: 'Explore electronic components, development boards, sensors and maker essentials.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&q=85'
  }
];

const highlights = [
  { icon: Cpu, label: 'Electronics' },
  { icon: CircuitBoard, label: 'PCB Solutions' },
  { icon: Printer, label: '3D Printing' },
  { icon: Code2, label: 'Programming' }
];

function ContactOptions() {
  return (
    <details className="kt-contact-dropdown">
      <summary className="kt-button kt-button-primary">
        Contact Us <ArrowRight size={18} />
      </summary>
      <div className="kt-dropdown-content">
        <a href="https://wa.me/918050111705" target="_blank" rel="noreferrer">
          <MessageCircle size={19} />
          <span>
            <strong>WhatsApp</strong>
            <small>Chat with our team</small>
          </span>
        </a>
        <a href="mailto:customerservice.kadronictech@gmail.com">
          <Mail size={19} />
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

function Hero() {
  return (
    <section className="kt-hero" id="home">
      <div className="kt-video-background">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1800&q=85"
        >
          <source src="/kadronic-showreel.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="kt-hero-overlay" />
      <div className="kt-hero-grid" />

      <div className="kt-hero-content">
        <div className="kt-hero-label">
          <span className="kt-live-dot" />
          ENGINEERING • ELECTRONICS • INNOVATION
        </div>

        <h1>
          Turning Ideas
          <br />
          Into <span>Innovation.</span>
        </h1>

        <p>
          From electronic circuits and intelligent programming
          to 3D engineering and digital solutions — we help
          transform ideas into reality.
        </p>

        <div className="kt-hero-actions">
          <a href="#services" className="kt-button kt-button-primary">
            Explore Our Services <ArrowRight size={18} />
          </a>
          <a href="#products" className="kt-button kt-button-glass">
            Explore Store <ShoppingBag size={18} />
          </a>
        </div>

        <div className="kt-hero-highlights">
          {highlights.map(({ icon: Icon, label }) => (
            <div className="kt-highlight" key={label}>
              <Icon size={17} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="kt-hero-bottom">
        <span>ENGINEER YOUR IDEAS</span>
        <span className="kt-scroll-indicator">
          SCROLL TO EXPLORE <ChevronRight size={15} />
        </span>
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
          Complete engineering, electronics and digital solutions
          for makers, students, businesses and innovators.
        </p>
      </div>

      <div className="kt-service-grid">
        {services.map(({ icon: Icon, number, title, description, image }) => (
          <article className="kt-service-card" key={number}>
            <div className="kt-service-image">
              <img src={image} alt={title} loading="lazy" />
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

        <div className="kt-product-visual">
          <div className="kt-product-glow" />
          <img
            src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1100&q=90"
            alt="Electronics engineering components"
            loading="lazy"
          />
          <div className="kt-product-floating">
            <Cpu size={21} />
            <span>Components & Electronics</span>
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
        <span>© {new Date().getFullYear()} KADRONIC Technologies. All rights reserved.</span>
        <span>ENGINEER YOUR IDEAS.</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="kt-website">
      <style>{`
        .kt-website {
          --kt-ink: #14243d;
          --kt-muted: #64748b;
          --kt-cyan: #00a9c7;
          --kt-blue: #3569e8;
          --kt-violet: #8562dc;
          color: var(--kt-ink);
          background: #f7f9fd;
          font-family: 'DM Sans', Arial, sans-serif;
          overflow: hidden;
        }

        .kt-website * { box-sizing: border-box; }

        .kt-header {
          height: 88px;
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
          text-decoration: none;
          color: #43516a;
          font-size: 14px;
          font-weight: 650;
          transition: color .2s;
        }

        .kt-nav a:hover { color: var(--kt-cyan); }

        .kt-shop-button, .kt-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          text-decoration: none;
          font-weight: 750;
          border-radius: 11px;
          transition: transform .25s, box-shadow .25s;
        }

        .kt-shop-button {
          background: linear-gradient(110deg, #087fc8, #4167e9);
          color: white;
          padding: 14px 20px;
          font-size: 14px;
        }

        .kt-button:hover, .kt-shop-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(35, 100, 190, .2);
        }

        .kt-mobile-menu {
          display: none;
          border: 0;
          background: transparent;
          color: var(--kt-ink);
          cursor: pointer;
        }

        /* CINEMATIC HERO */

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

        .kt-video-background, .kt-video-background video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .kt-video-background { z-index: -3; }

        .kt-video-background video {
          object-fit: cover;
          opacity: .75;
        }

        .kt-hero-overlay {
          position: absolute;
          inset: 0;
          z-index: -2;
          background:
            linear-gradient(90deg, rgba(5,16,34,.96) 0%, rgba(5,18,39,.83) 45%, rgba(5,18,39,.30) 100%),
            linear-gradient(0deg, rgba(5,16,34,.52), transparent 40%);
        }

        .kt-hero-grid {
          position: absolute;
          inset: 0;
          z-index: -1;
          opacity: .15;
          pointer-events: none;
          background-image:
            linear-gradient(rgba(120,200,255,.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(120,200,255,.2) 1px, transparent 1px);
          background-size: 65px 65px;
          mask-image: linear-gradient(90deg, black, transparent 90%);
        }

        .kt-hero-content {
          max-width: 760px;
          animation: ktAppear .9s ease both;
        }

        @keyframes ktAppear {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .kt-hero-label, .kt-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 11px;
          font-weight: 850;
          letter-spacing: 2.6px;
          color: #078fae;
        }

        .kt-hero-label {
          color: #91e8f5;
          padding: 10px 14px;
          border: 1px solid rgba(120,220,245,.3);
          border-radius: 30px;
          background: rgba(20,80,110,.24);
        }

        .kt-live-dot {
          width: 8px;
          height: 8px;
          background: #39e3cb;
          border-radius: 50%;
          box-shadow: 0 0 14px #39e3cb;
          animation: ktPulse 1.8s infinite;
        }

        @keyframes ktPulse {
          50% { opacity: .35; box-shadow: 0 0 3px #39e3cb; }
        }

        .kt-hero h1 {
          color: white;
          font-size: clamp(48px, 6.2vw, 82px);
          letter-spacing: -3.8px;
          line-height: 1.04;
          margin: 28px 0 22px;
          font-weight: 850;
        }

        .kt-hero h1 span,
        .kt-section-heading h2 span,
        .kt-products-copy h2 span,
        .kt-contact-copy h2 span {
          background: linear-gradient(100deg, #22d4e8, #6485ff 60%, #b18aff);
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

        .kt-button { padding: 15px 22px; font-size: 14px; }

        .kt-button-primary {
          background: linear-gradient(105deg, #00a9c7, #416de9 65%, #8562dc);
          color: white;
          box-shadow: 0 10px 28px rgba(0,150,210,.23);
        }

        .kt-button-glass {
          color: white;
          border: 1px solid rgba(255,255,255,.36);
          background: rgba(255,255,255,.09);
          backdrop-filter: blur(10px);
        }

        .kt-hero-highlights {
          display: flex;
          flex-wrap: wrap;
          gap: 25px;
          margin-top: 55px;
          padding-top: 24px;
          border-top: 1px solid rgba(255,255,255,.17);
        }

        .kt-highlight {
          display: flex;
          align-items: center;
          gap: 9px;
          color: rgba(255,255,255,.8);
          font-size: 12px;
          font-weight: 700;
        }

        .kt-highlight svg { color: #71d9ed; }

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
        }

        /* SERVICES */

        .kt-section {
          padding: 105px 7%;
        }

        .kt-services {
          background:
            radial-gradient(ellipse at 0 20%, rgba(0,180,220,.07), transparent 35%),
            radial-gradient(ellipse at 100% 85%, rgba(130,100,240,.07), transparent 35%),
            #f7f9fd;
        }

        .kt-section-heading {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 55px;
        }

        .kt-section-heading h2, .kt-products-copy h2,
        .kt-contact-copy h2 {
          color: #14243d;
          font-size: clamp(32px, 4vw, 48px);
          letter-spacing: -1.7px;
          line-height: 1.15;
          margin: 17px 0;
          font-weight: 850;
        }

        .kt-section-heading p, .kt-products-copy p,
        .kt-contact-copy p {
          color: var(--kt-muted);
          line-height: 1.85;
          font-size: 15px;
        }

        .kt-service-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0,1fr));
          gap: 23px;
        }

        .kt-service-card {
          overflow: hidden;
          background: white;
          border: 1px solid #e6ecf5;
          border-radius: 17px;
          box-shadow: 0 12px 35px rgba(28,53,95,.055);
          transition: transform .3s, box-shadow .3s, border-color .3s;
        }

        .kt-service-card:hover {
          transform: translateY(-8px);
          border-color: #9bd9e8;
          box-shadow: 0 22px 45px rgba(28,80,140,.12);
        }

        .kt-service-image {
          height: 175px;
          position: relative;
          overflow: hidden;
          background: #eaf1fa;
        }

        .kt-service-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .6s;
        }

        .kt-service-card:hover .kt-service-image img {
          transform: scale(1.07);
        }

        .kt-service-number {
          position: absolute;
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

        .kt-service-body { padding: 22px; }

        .kt-service-body h3 {
          color: #1a2b45;
          font-size: 17px;
          margin: 0 0 10px;
          font-weight: 800;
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
          text-decoration: none;
        }

        /* ONLINE STORE PROMO */

        .kt-products {
          background: white;
          border-top: 1px solid #e9eef6;
          border-bottom: 1px solid #e9eef6;
        }

        .kt-products-inner {
          max-width: 1250px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 65px;
          align-items: center;
        }

        .kt-products-copy p { max-width: 500px; margin-bottom: 30px; }

        .kt-product-visual {
          height: 390px;
          position: relative;
          border-radius: 23px;
          overflow: hidden;
          background: #e9f2fb;
          box-shadow: 0 22px 55px rgba(32,70,120,.12);
        }

        .kt-product-visual > img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .kt-product-glow {
          position: absolute;
          z-index: 1;
          inset: 0;
          background: linear-gradient(0deg,rgba(7,24,48,.5),transparent 70%);
        }

        .kt-product-floating {
          position: absolute;
          z-index: 2;
          bottom: 22px;
          left: 22px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 18px;
          color: #213653;
          background: rgba(255,255,255,.94);
          border-radius: 12px;
          font-weight: 800;
          font-size: 13px;
        }

        .kt-product-floating svg { color: #008daf; }

        /* CONTACT */

        .kt-contact-section {
          position: relative;
          overflow: hidden;
          padding: 85px 9%;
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

        .kt-contact-copy { position: relative; z-index: 1; max-width: 650px; }

        .kt-contact-copy h2 { margin-bottom: 10px; }

        .kt-contact-copy p { margin: 0; }

        .kt-contact-dropdown { position: relative; z-index: 3; }

        .kt-contact-dropdown summary { list-style: none; cursor: pointer; }

        .kt-contact-dropdown summary::-webkit-details-marker { display: none; }

        .kt-dropdown-content {
          position: absolute;
          right: 0;
          bottom: calc(100% + 12px);
          width: 245px;
          padding: 9px;
          background: white;
          border: 1px solid #e4ebf4;
          border-radius: 15px;
          box-shadow: 0 15px 45px rgba(30,55,100,.16);
        }

        .kt-dropdown-content a {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 13px;
          text-decoration: none;
          color: #243750;
          border-radius: 10px;
        }

        .kt-dropdown-content a:hover { background: #eff7ff; }

        .kt-dropdown-content a > svg { color: #078eae; }

        .kt-dropdown-content strong, .kt-dropdown-content small { display: block; }

        .kt-dropdown-content strong { font-size: 13px; }

        .kt-dropdown-content small {
          margin-top: 3px;
          color: #8290a4;
          font-size: 11px;
        }

        /* FOOTER */

        .kt-footer {
          background: #101d31;
          color: white;
          padding: 65px 7% 0;
        }

        .kt-footer-main {
          display: grid;
          grid-template-columns: 1.3fr 1fr 1.5fr;
          gap: 45px;
          padding-bottom: 50px;
        }

        .kt-footer-brand img {
          width: 205px;
          max-height: 70px;
          object-fit: contain;
          background: white;
          border-radius: 5px;
        }

        .kt-footer-brand p {
          color: #a8b7cc;
          font-size: 13px;
          margin-top: 17px;
        }

        .kt-footer-links {
          display: flex;
          flex-direction: column;
          gap: 14px;
          align-items: flex-start;
        }

        .kt-footer-links strong {
          color: white;
          margin-bottom: 5px;
          font-size: 14px;
        }

        .kt-footer-links a, .kt-footer-links span {
          color: #aab8cc;
          font-size: 12px;
          text-decoration: none;
          line-height: 1.6;
          overflow-wrap: anywhere;
        }

        .kt-footer-links a:hover { color: #72dced; }

        .kt-footer-bottom {
          min-height: 65px;
          border-top: 1px solid rgba(255,255,255,.12);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          color: #8fa0b8;
          font-size: 11px;
        }

        /* RESPONSIVE */

        @media(max-width: 1050px) {
          .kt-service-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
          .kt-header { padding: 0 4%; }
          .kt-hero { padding-left: 7%; }
        }

        @media(max-width: 760px) {
          .kt-header { height: 75px; }
          .kt-brand img { width: 165px; }
          .kt-mobile-menu { display: block; }
          .kt-shop-button { margin-left: auto; padding: 11px 13px; font-size: 12px; }

          .kt-nav {
            display: none;
            position: absolute;
            top: 75px;
            left: 0;
            right: 0;
            padding: 20px 6%;
            background: white;
            border-bottom: 1px solid #e6edf6;
            box-shadow: 0 15px 25px rgba(20,40,80,.08);
          }

          .kt-nav-open { display: flex; flex-direction: column; align-items: flex-start; gap: 22px; }

          .kt-hero { min-height: 680px; padding: 70px 7% 105px; }
          .kt-hero h1 { font-size: clamp(43px, 11vw, 65px); letter-spacing: -2px; }
          .kt-hero-content > p { font-size: 15px; }
          .kt-hero-highlights { gap: 15px 20px; }
          .kt-hero-bottom { left: 7%; right: 7%; font-size: 8px; }

          .kt-section { padding: 75px 6%; }
          .kt-service-grid { gap: 15px; }
          .kt-service-image { height: 145px; }
          .kt-service-body { padding: 16px; }
          .kt-service-body h3 { font-size: 15px; }
          .kt-service-body p { font-size: 12px; min-height: 100px; }

          .kt-products-inner { grid-template-columns: 1fr; gap: 35px; }
          .kt-product-visual { height: 290px; }

          .kt-contact-section { padding: 70px 7%; flex-direction: column; align-items: flex-start; }
          .kt-footer-main { grid-template-columns: 1fr 1fr; gap: 35px; }
          .kt-footer-brand { grid-column: 1 / -1; }
        }

        @media(max-width: 420px) {
          .kt-shop-button { font-size: 0; gap: 0; width: 42px; height: 42px; padding: 0; }
          .kt-shop-button svg { width: 19px; }
          .kt-service-grid { grid-template-columns: 1fr; }
          .kt-service-image { height: 190px; }
          .kt-service-body p { min-height: auto; }
          .kt-footer-main { grid-template-columns: 1fr; }
          .kt-footer-brand { grid-column: auto; }
          .kt-footer-bottom { flex-direction: column; align-items: flex-start; justify-content: center; padding: 18px 0; }
          .kt-hero-bottom .kt-scroll-indicator { display: none; }
        }

        @media(prefers-reduced-motion: reduce) {
          .kt-website *, .kt-website *::before, .kt-website *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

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
