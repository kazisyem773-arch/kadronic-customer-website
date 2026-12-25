
import React, { useEffect, useMemo, useState } from 'react';
import { supabase } from './supabase';
import {
  Search,
  ShoppingCart,
  Plus,
  Minus,
  X,
  ArrowLeft,
  ArrowRight,
  Package,
  LoaderCircle,
  MessageCircle,
  RefreshCw,
  Trash2,
  ShieldCheck,
  ShoppingBag,
  Cpu,
  CheckCircle2,
  Truck,
  Headphones,
  AlertCircle
} from 'lucide-react';

const WHATSAPP_NUMBER = '918050111705';

const PRODUCT_COLUMNS =
  'id, name, sku, category, description, quantity, unit, selling_price, image_url';

const money = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(Number(value) || 0);

const EMPTY_CUSTOMER = {
  name: '',
  phone: '',
  email: '',
  address: '',
  landmark: '',
  pin: '',
  city: '',
  state: '',
  country: 'India',
  notes: ''
};

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [customer, setCustomer] = useState(EMPTY_CUSTOMER);

  async function loadProducts(showLoader = true) {
    if (showLoader) setLoading(true);
    setError('');

    const { data, error: fetchError } = await supabase
      .from('customer_components')
      .select(PRODUCT_COLUMNS)
      .order('name', { ascending: true });

    if (fetchError) {
      setError(fetchError.message);
      if (!products.length) setProducts([]);
    } else {
      const updatedProducts = data || [];
      setProducts(updatedProducts);

      setCart(current =>
        current
          .map(item => {
            const latest = updatedProducts.find(p => p.id === item.id);
            if (!latest) return null;

            const stock = Math.max(0, Number(latest.quantity) || 0);
            const price = Number(latest.selling_price) || 0;

            if (stock <= 0 || price <= 0) return null;

            return {
              ...latest,
              quantity: Math.min(item.quantity, stock)
            };
          })
          .filter(Boolean)
      );
    }

    if (showLoader) setLoading(false);
  }

  useEffect(() => {
    loadProducts();

    const channel = supabase
      .channel('customer-shop-inventory')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'components'
        },
        () => loadProducts(false)
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const categories = useMemo(() => [
    'All',
    ...new Set(
      products
        .map(product => product.category)
        .filter(Boolean)
    )
  ], [products]);

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();

    return products.filter(product => {
      const matchesCategory =
        category === 'All' || product.category === category;

      const matchesSearch =
        (product.name || '').toLowerCase().includes(term) ||
        (product.sku || '').toLowerCase().includes(term) ||
        (product.description || '').toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [products, search, category]);

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (sum, item) =>
      sum + item.quantity * Number(item.selling_price || 0),
    0
  );

  function getCartQuantity(productId) {
    return cart.find(item => item.id === productId)?.quantity || 0;
  }

  function openCart() {
    setShowCart(true);
    setShowCheckout(false);
  }

  function addToCart(product) {
    const stock = Math.max(0, Number(product.quantity) || 0);
    const price = Number(product.selling_price) || 0;

    if (stock <= 0 || price <= 0) return;

    setCart(current => {
      const existing = current.find(item => item.id === product.id);

      if (existing) {
        return current.map(item =>
          item.id === product.id
            ? {
                ...item,
                ...product,
                quantity: Math.min(item.quantity + 1, stock)
              }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  }

  function updateCartQuantity(id, change) {
    setCart(current =>
      current
        .map(item => {
          if (item.id !== id) return item;

          const product = products.find(p => p.id === id);
          const stock = Math.max(
            0,
            Number(product?.quantity ?? item.quantity) || 0
          );

          return {
            ...item,
            quantity: Math.min(
              Math.max(item.quantity + change, 0),
              stock
            )
          };
        })
        .filter(item => item.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCart(current => current.filter(item => item.id !== id));
  }

  function updateCustomer(field, value) {
    setCustomer(current => ({
      ...current,
      [field]: value
    }));
  }

  function askProductPrice(product) {
    const message = [
      '*KADRONIC TECHNOLOGIES*',
      '*PRODUCT PRICE ENQUIRY*',
      '',
      `Product: ${product.name}`,
      `SKU: ${product.sku || 'N/A'}`,
      `Available stock: ${Number(product.quantity) || 0} ${product.unit || 'pcs'}`,
      '',
      'Hello, I would like to know the price and availability of this product.'
    ].join('\n');

    window.open(
      `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  function sendOrder(event) {
    event.preventDefault();

    if (!cart.length) return;

    const invalidStockItem = cart.find(item => {
      const product = products.find(p => p.id === item.id);

      return (
        !product ||
        item.quantity > Math.max(0, Number(product.quantity) || 0) ||
        Number(product.selling_price) <= 0 ||
        Number(product.selling_price) !== Number(item.selling_price)
      );
    });

    if (invalidStockItem) {
      alert(
        `The availability or price of ${invalidStockItem.name} has changed. Please review your cart.`
      );
      loadProducts();
      setShowCheckout(false);
      return;
    }

    const orderNumber = `KAD-${Date.now().toString().slice(-8)}`;

    const itemLines = cart.map((item, index) => {
      const lineTotal =
        Number(item.selling_price || 0) * item.quantity;

      return [
        `${index + 1}. ${item.name}`,
        `   SKU: ${item.sku || 'N/A'}`,
        `   Quantity: ${item.quantity} ${item.unit || 'pcs'}`,
        `   Unit price: ${money(item.selling_price)}`,
        `   Subtotal: ${money(lineTotal)}`
      ].join('\n');
    });

    const message = [
      '*KADRONIC TECHNOLOGIES*',
      '*NEW ORDER REQUEST*',
      '',
      `Order Reference: ${orderNumber}`,
      '',
      '*CUSTOMER DETAILS*',
      `Full Name: ${customer.name}`,
      `Phone: ${customer.phone}`,
      `Email: ${customer.email || 'Not provided'}`,
      '',
      '*DELIVERY ADDRESS*',
      `Address: ${customer.address}`,
      `Landmark: ${customer.landmark || 'Not provided'}`,
      `PIN Code: ${customer.pin}`,
      `City: ${customer.city}`,
      `State: ${customer.state}`,
      `Country: ${customer.country}`,
      '',
      '*ORDER ITEMS*',
      ...itemLines,
      '',
      `*TOTAL: ${money(cartTotal)}*`,
      '',
      `Additional Notes: ${customer.notes || 'None'}`,
      '',
      'Please confirm product availability, final delivery charges and payment details.',
      '',
      'Thank you.'
    ].join('\n');

    const whatsappUrl =
      `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;

    const whatsappWindow = window.open(
      whatsappUrl,
      '_blank',
      'noopener,noreferrer'
    );

    if (!whatsappWindow) {
      window.location.href = whatsappUrl;
    }
  }

  return (
    <div className="kt-shop-page">
      <style>{`
        .kt-shop-page {
          --kt-navy: #10213c;
          --kt-blue: #1769aa;
          --kt-purple: #625fc0;
          --kt-muted: #718096;
          --kt-border: #e5eaf2;
          min-height: 100vh;
          background: #f6f8fc;
          color: var(--kt-navy);
          font-family: 'DM Sans', sans-serif;
          padding-bottom: 65px;
        }

        .kt-shop-page *,
        .kt-shop-page *::before,
        .kt-shop-page *::after {
          box-sizing: border-box;
        }

        .kt-shop-page button,
        .kt-shop-page input,
        .kt-shop-page textarea {
          font-family: inherit;
        }

        .kt-shop-page button:focus-visible,
        .kt-shop-page a:focus-visible,
        .kt-shop-page input:focus-visible,
        .kt-shop-page textarea:focus-visible {
          outline: 3px solid #1769aa55;
          outline-offset: 3px;
        }

        .kt-shop-top {
          position: sticky;
          top: 0;
          z-index: 100;
          min-height: 85px;
          background: rgba(255,255,255,.96);
          backdrop-filter: blur(15px);
          padding: 8px 6%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          border-bottom: 1px solid #e8edf4;
          box-shadow: 0 4px 20px rgba(16,33,60,.035);
        }

        .kt-shop-brand {
          display: inline-flex;
          align-items: center;
          text-decoration: none;
          min-width: 0;
        }

        .kt-shop-logo {
          display: block;
          width: 350px;
          max-width: 100%;
          height: 68px;
          object-fit: contain;
          object-position: left center;
        }

        .kt-shop-cart {
          flex-shrink: 0;
          border: 1px solid #dce6f1;
          border-radius: 11px;
          background: #f5f9fd;
          color: var(--kt-navy);
          padding: 12px 18px;
          display: flex;
          align-items: center;
          gap: 9px;
          font-weight: 800;
          cursor: pointer;
          transition: .2s;
        }

        .kt-shop-cart:hover {
          background: #eaf3fb;
          border-color: #b8d3eb;
          transform: translateY(-2px);
        }

        .kt-shop-hero {
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(circle at 80% 15%, rgba(104,128,220,.15), transparent 30%),
            linear-gradient(115deg,#fff 0%,#f3f7ff 57%,#edf2ff 100%);
          border-bottom: 1px solid #e4eaf5;
          padding: 45px 6%;
        }

        .kt-shop-hero-inner {
          max-width: 1250px;
          margin: auto;
        }

        .kt-shop-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          align-items: center;
          gap: 48px;
          min-height: 355px;
        }

        .kt-shop-hero-content {
          min-width: 0;
        }

        .kt-shop-back {
          color: #3979ae;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
          display: inline-flex;
          gap: 8px;
          align-items: center;
          margin-bottom: 24px;
          padding: 9px 14px;
          border: 1px solid #d8e6f3;
          background: rgba(255,255,255,.85);
          border-radius: 30px;
          transition: .2s;
        }

        .kt-shop-back:hover {
          color: var(--kt-navy);
          background: white;
          transform: translateX(-3px);
        }

        .kt-shop-eyebrow {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #526fc5;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 15px;
        }

        .kt-shop-eyebrow::before {
          content: '';
          width: 24px;
          height: 2px;
          background: #647fe0;
        }

        .kt-shop-hero h1 {
          max-width: 650px;
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(36px,4.5vw,56px);
          font-weight: 800;
          line-height: 1.1;
          margin: 0 0 18px;
          letter-spacing: -2px;
          color: var(--kt-navy);
        }

        .kt-shop-hero h1 span {
          display: block;
          background: linear-gradient(100deg,#1769aa,#7165c9);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .kt-shop-hero p {
          max-width: 520px;
          color: #647b95;
          margin: 0;
          font-size: 15px;
          line-height: 1.8;
        }

        .kt-shop-hero-features {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin-top: 21px;
        }

        .kt-shop-hero-feature {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 9px 11px;
          background: rgba(255,255,255,.85);
          border: 1px solid #e0e8f4;
          border-radius: 9px;
          color: #435875;
          font-size: 11px;
          font-weight: 700;
        }

        .kt-shop-hero-feature svg {
          color: #5279ca;
        }

        .kt-shop-explore {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-top: 24px;
          padding: 14px 21px;
          border-radius: 10px;
          background: linear-gradient(110deg,#1769aa,#625fc0);
          color: white;
          text-decoration: none;
          font-size: 13px;
          font-weight: 800;
          box-shadow: 0 8px 20px rgba(55,91,174,.2);
          transition: .2s;
        }

        .kt-shop-explore:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 25px rgba(55,91,174,.28);
        }

        .kt-shop-hero-visual {
          position: relative;
          height: 350px;
          overflow: hidden;
          border-radius: 22px;
          background: #e7effb;
          box-shadow: 0 18px 45px rgba(31,65,112,.13);
        }

        .kt-shop-hero-visual img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .kt-shop-hero-visual::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg,rgba(20,44,79,.08),transparent 65%);
          pointer-events: none;
        }

        .kt-shop-trust {
          max-width: 1250px;
          margin: 0 auto;
          padding: 23px 22px;
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 15px;
        }

        .kt-shop-trust-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 15px;
          background: white;
          border: 1px solid #e9edf4;
          border-radius: 13px;
        }

        .kt-shop-trust-icon {
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 11px;
          background: #edf4fc;
          color: #1769aa;
        }

        .kt-shop-trust-item strong {
          display: block;
          font-size: 12px;
          color: #26364e;
        }

        .kt-shop-trust-item small {
          display: block;
          margin-top: 4px;
          font-size: 10px;
          color: #8491a4;
        }

        .kt-shop-content {
          max-width: 1250px;
          margin: auto;
          padding: 35px 22px;
          scroll-margin-top: 95px;
        }

        .kt-shop-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 15px;
          margin-bottom: 20px;
        }

        .kt-shop-section-heading h2 {
          font-family: 'Space Grotesk',sans-serif;
          font-size: 27px;
          margin: 0;
          letter-spacing: -.8px;
        }

        .kt-shop-section-heading p {
          margin: 6px 0 0;
          color: #8491a4;
          font-size: 12px;
        }

        .kt-shop-tools {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
        }

        .kt-shop-search {
          flex: 1;
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 10px;
          background: white;
          border: 1px solid #e0e6ef;
          border-radius: 12px;
          padding: 0 15px;
          transition: .2s;
        }

        .kt-shop-search:focus-within {
          border-color: #8cb6dd;
          box-shadow: 0 0 0 3px #1769aa12;
        }

        .kt-shop-search input {
          width: 100%;
          min-width: 0;
          border: 0;
          outline: 0;
          padding: 14px 0;
          font-size: 13px;
          background: transparent;
          color: var(--kt-navy);
        }

        .kt-shop-refresh {
          display: flex;
          align-items: center;
          gap: 8px;
          background: white;
          border: 1px solid #dce4ef;
          border-radius: 11px;
          padding: 0 15px;
          color: #435875;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }

        .kt-shop-refresh:hover {
          background: #edf4fc;
        }

        .kt-shop-refresh:disabled {
          opacity: .6;
          cursor: wait;
        }

        .kt-shop-categories {
          display: flex;
          gap: 9px;
          overflow-x: auto;
          padding: 2px 1px 14px;
          margin-bottom: 12px;
          scrollbar-width: thin;
        }

        .kt-shop-category {
          white-space: nowrap;
          flex-shrink: 0;
          border: 1px solid #dce4ef;
          background: white;
          color: #35445c;
          padding: 9px 16px;
          border-radius: 30px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 700;
          transition: .2s;
        }

        .kt-shop-category:hover {
          border-color: #8cb6dd;
          color: #1769aa;
        }

        .kt-shop-category.active {
          background: #1769aa;
          color: white;
          border-color: #1769aa;
        }

        .kt-shop-results {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin: 8px 0 16px;
          color: #8491a4;
          font-size: 11px;
        }

        .kt-shop-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill,minmax(225px,1fr));
          gap: 19px;
        }

        .kt-product-card {
          min-width: 0;
          background: white;
          border: 1px solid #e7ebf2;
          border-radius: 15px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform .2s,box-shadow .2s,border-color .2s;
        }

        .kt-product-card:hover {
          transform: translateY(-4px);
          border-color: #d7e5f4;
          box-shadow: 0 13px 30px #142d4b12;
        }

        .kt-product-image {
          position: relative;
          height: 190px;
          background: #f1f5fa;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .kt-product-image img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 10px;
          transition: transform .35s;
        }

        .kt-product-card:hover .kt-product-image img {
          transform: scale(1.045);
        }

        .kt-product-placeholder {
          color: #a5b3c4;
        }

        .kt-product-stock-tag {
          position: absolute;
          top: 11px;
          left: 11px;
          padding: 6px 9px;
          background: rgba(255,255,255,.94);
          border: 1px solid #e5eaf2;
          border-radius: 20px;
          font-size: 9px;
          font-weight: 800;
          color: #25815d;
        }

        .kt-product-stock-tag.out {
          color: #c24c4c;
        }

        .kt-product-info {
          padding: 16px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .kt-product-category {
          color: #1769aa;
          font-size: 10px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: .8px;
        }

        .kt-product-info h3 {
          margin: 8px 0;
          font-size: 15px;
          line-height: 1.4;
          overflow-wrap: anywhere;
          color: #17243b;
        }

        .kt-product-description {
          color: #8290a2;
          font-size: 11px;
          line-height: 1.6;
          min-height: 35px;
          margin: 0 0 15px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .kt-product-bottom {
          margin-top: auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
        }

        .kt-product-price {
          font-weight: 900;
          font-size: 16px;
          color: #10213c;
        }

        .kt-product-stock {
          color: #8491a4;
          font-size: 10px;
          margin-top: 5px;
        }

        .kt-add-button {
          background: #1769aa;
          color: white;
          border: 0;
          border-radius: 9px;
          padding: 10px 12px;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
          transition: .2s;
        }

        .kt-add-button:hover:not(:disabled) {
          background: #105589;
          transform: translateY(-1px);
        }

        .kt-add-button:disabled {
          background: #cbd5e1;
          cursor: not-allowed;
        }

        .kt-product-quantity {
          display: flex;
          align-items: center;
          gap: 8px;
          border: 1px solid #dce4ef;
          border-radius: 9px;
          padding: 4px;
          background: #f8fafc;
        }

        .kt-product-quantity button {
          width: 28px;
          height: 28px;
          display: grid;
          place-items: center;
          border: 0;
          border-radius: 6px;
          background: #1769aa;
          color: white;
          cursor: pointer;
        }

        .kt-product-quantity button:disabled {
          background: #cbd5e1;
          cursor: not-allowed;
        }

        .kt-product-quantity strong {
          min-width: 17px;
          text-align: center;
          font-size: 12px;
        }

        .kt-shop-message {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 14px;
          padding: 40px 20px;
          text-align: center;
          color: #64748b;
        }

        .kt-shop-message svg {
          color: #1769aa;
        }

        .kt-shop-message p {
          font-size: 13px;
          line-height: 1.7;
        }

        .kt-floating-cart {
          position: fixed;
          right: 28px;
          bottom: 25px;
          z-index: 900;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          min-height: 59px;
          padding: 0 22px;
          border: 0;
          border-radius: 50px;
          color: white;
          background: linear-gradient(135deg,#1769aa,#104b80);
          box-shadow: 0 9px 28px #123c6650;
          cursor: pointer;
          font: inherit;
          font-weight: 800;
          font-size: 13px;
          transition: transform .2s,box-shadow .2s;
          animation: kt-cart-appear .35s ease-out;
        }

        .kt-floating-cart:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 32px #123c6660;
        }

        .kt-floating-cart-icon {
          position: relative;
          display: flex;
          align-items: center;
        }

        .kt-floating-cart-count {
          position: absolute;
          top: -10px;
          right: -12px;
          min-width: 20px;
          height: 20px;
          padding: 0 4px;
          border-radius: 20px;
          display: grid;
          place-items: center;
          background: #ffb547;
          color: #10213c;
          border: 2px solid #1769aa;
          font-size: 10px;
          font-weight: 900;
        }

        .kt-floating-cart-total {
          border-left: 1px solid #ffffff55;
          padding-left: 12px;
          font-size: 12px;
        }

        @keyframes kt-cart-appear {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .kt-shop-overlay {
          position: fixed;
          inset: 0;
          background: rgba(8,20,39,.62);
          backdrop-filter: blur(4px);
          z-index: 1000;
          display: flex;
          justify-content: flex-end;
          animation: kt-overlay-in .2s ease-out;
        }

        @keyframes kt-overlay-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .kt-shop-panel {
          background: #f7f9fc;
          width: min(510px,100%);
          height: 100%;
          overflow-y: auto;
          padding: 0;
          box-shadow: -15px 0 55px #06152b25;
          animation: kt-panel-in .28s ease-out;
        }

        @keyframes kt-panel-in {
          from { transform: translateX(35px); opacity: .7; }
          to { transform: translateX(0); opacity: 1; }
        }

        .kt-shop-panel-head {
          position: sticky;
          top: 0;
          z-index: 5;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          padding: 22px 24px;
          background: white;
          border-bottom: 1px solid #e8edf4;
        }

        .kt-panel-title {
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .kt-panel-title-icon {
          width: 43px;
          height: 43px;
          border-radius: 13px;
          display: grid;
          place-items: center;
          background: #e9f3fc;
          color: #1769aa;
        }

        .kt-shop-panel-head h2 {
          margin: 0;
          font-size: 20px;
          color: #10213c;
        }

        .kt-panel-subtitle {
          display: block;
          color: #8491a4;
          font-size: 11px;
          margin-top: 4px;
        }

        .kt-shop-close {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          border: 0;
          background: #f0f3f8;
          color: #34445b;
          border-radius: 11px;
          cursor: pointer;
          transition: .2s;
        }

        .kt-shop-close:hover {
          background: #e1e8f1;
          transform: rotate(90deg);
        }

        .kt-cart-body {
          padding: 22px 24px 35px;
        }

        .kt-cart-section-label {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
          color: #64748b;
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: .8px;
        }

        .kt-cart-section-label span:last-child {
          color: #1769aa;
        }

        .kt-cart-item {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 14px;
          margin-bottom: 11px;
          background: white;
          border: 1px solid #e8edf4;
          border-radius: 14px;
        }

        .kt-cart-image {
          width: 72px;
          height: 72px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          overflow: hidden;
          border-radius: 10px;
          background: #f0f4f9;
          color: #9aa8ba;
        }

        .kt-cart-image img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .kt-cart-item-info {
          min-width: 0;
          flex: 1;
        }

        .kt-cart-item h4 {
          margin: 0 0 5px;
          color: #17243b;
          font-size: 13px;
          line-height: 1.4;
          overflow-wrap: anywhere;
        }

        .kt-cart-item small {
          display: block;
          color: #8190a3;
          font-size: 10px;
        }

        .kt-cart-item-price {
          color: #10213c;
          font-size: 12px;
          white-space: nowrap;
        }

        .kt-cart-item-controls {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 10px;
        }

        .kt-quantity {
          display: inline-flex;
          align-items: center;
          padding: 3px;
          background: #f1f5f9;
          border: 1px solid #e5ebf3;
          border-radius: 9px;
        }

        .kt-quantity button {
          width: 27px;
          height: 27px;
          display: grid;
          place-items: center;
          border: 0;
          background: white;
          color: #1769aa;
          border-radius: 7px;
          cursor: pointer;
        }

        .kt-quantity button:disabled {
          opacity: .4;
          cursor: not-allowed;
        }

        .kt-quantity strong {
          min-width: 30px;
          text-align: center;
          font-size: 12px;
          color: #26364e;
        }

        .kt-remove-item {
          width: 31px;
          height: 31px;
          display: grid;
          place-items: center;
          border: 0;
          border-radius: 8px;
          background: #fff0f0;
          color: #d34c4c;
          cursor: pointer;
        }

        .kt-remove-item:hover {
          background: #ffe0e0;
        }

        .kt-empty-cart {
          background: white;
          border: 1px dashed #cbd7e5;
          border-radius: 17px;
          text-align: center;
          padding: 43px 20px;
          margin-top: 10px;
        }

        .kt-empty-cart-icon {
          width: 66px;
          height: 66px;
          margin: 0 auto 15px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #edf4fb;
          color: #1769aa;
        }

        .kt-empty-cart h3 {
          margin: 0 0 8px;
          color: #17243b;
          font-size: 18px;
        }

        .kt-empty-cart p {
          color: #8290a2;
          font-size: 12px;
          margin: 0 0 19px;
        }

        .kt-continue-shopping {
          border: 0;
          border-radius: 10px;
          padding: 11px 18px;
          background: #1769aa;
          color: white;
          font-weight: 700;
          cursor: pointer;
        }

        .kt-cart-summary {
          margin-top: 21px;
          padding: 19px;
          border: 1px solid #e5ebf3;
          border-radius: 15px;
          background: white;
        }

        .kt-summary-heading {
          color: #17243b;
          font-size: 14px;
          margin: 0 0 16px;
        }

        .kt-summary-row {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          margin: 12px 0;
          color: #718096;
          font-size: 12px;
        }

        .kt-summary-row strong {
          color: #34445b;
        }

        .kt-summary-divider {
          height: 1px;
          background: #e8edf4;
          margin: 15px 0;
        }

        .kt-cart-total {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          color: #10213c;
          font-size: 15px;
          font-weight: 900;
        }

        .kt-cart-total strong {
          color: #1769aa;
          font-size: 20px;
        }

        .kt-delivery-note {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          margin-top: 15px;
          padding: 12px;
          border-radius: 10px;
          background: #f0f6fc;
          color: #647b95;
          font-size: 10px;
          line-height: 1.6;
        }

        .kt-delivery-note svg {
          flex-shrink: 0;
          color: #1769aa;
        }

        .kt-checkout-button {
          width: 100%;
          min-height: 51px;
          margin-top: 17px;
          border: 0;
          background: linear-gradient(135deg,#1769aa,#104b80);
          color: white;
          padding: 13px 17px;
          border-radius: 11px;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          box-shadow: 0 6px 17px #1769aa28;
          transition: .2s;
        }

        .kt-checkout-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 22px #1769aa40;
        }

        .kt-checkout-button:disabled {
          opacity: .6;
          cursor: not-allowed;
        }

        .kt-checkout-form {
          padding: 22px 24px 32px;
        }

        .kt-checkout-intro {
          margin: 0 0 19px;
          padding: 13px;
          border-radius: 11px;
          background: #edf5fc;
          color: #55708c;
          font-size: 11px;
          line-height: 1.7;
        }

        .kt-checkout-form label {
          display: block;
          color: #34445b;
          font-size: 11px;
          font-weight: 800;
          margin: 16px 0 7px;
        }

        .kt-checkout-form input,
        .kt-checkout-form textarea {
          width: 100%;
          border: 1px solid #dce4ef;
          border-radius: 9px;
          padding: 12px;
          font-size: 12px;
          outline: none;
          background: white;
          color: #17243b;
          transition: .2s;
        }

        .kt-checkout-form textarea {
          min-height: 78px;
          resize: vertical;
        }

        .kt-checkout-form input:focus,
        .kt-checkout-form textarea:focus {
          border-color: #1769aa;
          box-shadow: 0 0 0 3px #1769aa18;
        }

        .kt-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .kt-form-note {
          font-size: 10px;
          color: #8190a3;
          line-height: 1.7;
          text-align: center;
          margin-top: 13px;
        }

        .kt-back-cart {
          width: 100%;
          margin-top: 12px;
          padding: 12px;
          background: white;
          border: 1px solid #dce4ef;
          border-radius: 10px;
          color: #34445b;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }

        @media (max-width: 850px) {
          .kt-shop-hero-grid {
            grid-template-columns: 1fr 1fr;
            gap: 25px;
          }

          .kt-shop-hero-visual {
            height: 300px;
          }

          .kt-shop-hero h1 {
            font-size: clamp(32px,5vw,45px);
          }

          .kt-shop-trust {
            gap: 9px;
          }
        }

        @media (max-width: 600px) {
          .kt-shop-top {
            min-height: 72px;
            padding: 8px 14px;
            gap: 8px;
          }

          .kt-shop-brand {
            flex: 1;
            min-width: 0;
          }

          .kt-shop-logo {
            width: 230px;
            max-width: calc(100vw - 125px);
            height: 54px;
          }

          .kt-shop-cart {
            padding: 10px 11px;
            font-size: 11px;
            gap: 6px;
          }

          .kt-shop-hero {
            padding: 25px 17px 29px;
          }

          .kt-shop-hero-grid {
            grid-template-columns: 1fr;
            gap: 23px;
            min-height: auto;
          }

          .kt-shop-hero h1 {
            font-size: clamp(34px,9vw,43px);
            letter-spacing: -1.4px;
          }

          .kt-shop-hero p {
            font-size: 13px;
            line-height: 1.7;
          }

          .kt-shop-hero-visual {
            height: 215px;
            border-radius: 15px;
          }

          .kt-shop-hero-feature {
            font-size: 9px;
            padding: 8px;
          }

          .kt-shop-explore {
            margin-top: 19px;
          }

          .kt-shop-trust {
            grid-template-columns: 1fr;
            padding: 17px 14px;
            gap: 9px;
          }

          .kt-shop-trust-item {
            padding: 12px;
          }

          .kt-shop-content {
            padding: 24px 14px;
          }

          .kt-shop-section-heading h2 {
            font-size: 23px;
          }

          .kt-shop-tools {
            gap: 8px;
          }

          .kt-shop-search {
            padding: 0 10px;
          }

          .kt-shop-search input {
            font-size: 11px;
          }

          .kt-shop-refresh {
            padding: 0 10px;
            font-size: 10px;
          }

          .kt-shop-grid {
            grid-template-columns: repeat(2,minmax(0,1fr));
            gap: 10px;
          }

          .kt-product-image {
            height: 130px;
          }

          .kt-product-info {
            padding: 11px;
          }

          .kt-product-info h3 {
            font-size: 12px;
          }

          .kt-product-price {
            font-size: 13px;
          }

          .kt-product-bottom {
            align-items: flex-start;
            flex-direction: column;
          }

          .kt-add-button {
            padding: 8px 9px;
            font-size: 10px;
          }

          .kt-product-quantity {
            align-self: flex-start;
          }

          .kt-floating-cart {
            right: 15px;
            bottom: 17px;
            min-height: 54px;
            padding: 0 17px;
            gap: 9px;
          }

          .kt-shop-panel-head {
            padding: 17px 16px;
          }

          .kt-cart-body {
            padding: 17px 14px 28px;
          }

          .kt-checkout-form {
            padding: 17px 16px 28px;
          }

          .kt-cart-item {
            gap: 9px;
            padding: 10px;
          }

          .kt-cart-image {
            width: 57px;
            height: 57px;
          }

          .kt-cart-item h4 {
            font-size: 11px;
          }

          .kt-cart-item-price {
            font-size: 10px;
          }

          .kt-form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .kt-shop-page *,
          .kt-shop-page *::before,
          .kt-shop-page *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      {/* HEADER */}
      <header className="kt-shop-top">
        <a
          className="kt-shop-brand"
          href="/"
          aria-label="KADRONIC Technologies Home"
        >
          <img
            src="/kad%20logo.png"
            alt="KADRONIC Technologies"
            className="kt-shop-logo"
          />
        </a>

        <button
          className="kt-shop-cart"
          onClick={openCart}
          aria-label={`Open cart with ${cartCount} items`}
        >
          <ShoppingCart size={19} />
          Cart ({cartCount})
        </button>
      </header>

      {/* HERO */}
      <section className="kt-shop-hero">
        <div className="kt-shop-hero-inner">
          <div className="kt-shop-hero-grid">
            <div className="kt-shop-hero-content">
              <a className="kt-shop-back" href="/">
                <ArrowLeft size={16} />
                Back to Home
              </a>

              <div className="kt-shop-eyebrow">
                KADRONIC TECHNOLOGIES STORE
              </div>

              <h1>
                Discover the Right
                <span>Components for Your Ideas.</span>
              </h1>

              <p>
                Explore electronics components, sensors, development
                boards and technical products to bring your projects
                to life.
              </p>

              <div className="kt-shop-hero-features">
                <div className="kt-shop-hero-feature">
                  <Cpu size={14} />
                  Electronics
                </div>

                <div className="kt-shop-hero-feature">
                  <CheckCircle2 size={14} />
                  Sensors & Modules
                </div>

                <div className="kt-shop-hero-feature">
                  <Package size={14} />
                  Development Boards
                </div>
              </div>

              <a className="kt-shop-explore" href="#kt-shop-products">
                Explore Products
                <ArrowRight size={17} />
              </a>
            </div>

            <div className="kt-shop-hero-visual">
              <img
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85"
                alt="Electronics circuit board and components"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST FEATURES */}
      <section className="kt-shop-trust">
        <div className="kt-shop-trust-item">
          <div className="kt-shop-trust-icon">
            <ShieldCheck size={20} />
          </div>
          <div>
            <strong>Reliable Products</strong>
            <small>Technical components for your projects</small>
          </div>
        </div>

        <div className="kt-shop-trust-item">
          <div className="kt-shop-trust-icon">
            <Truck size={20} />
          </div>
          <div>
            <strong>Delivery Coordination</strong>
            <small>Delivery details confirmed with our team</small>
          </div>
        </div>

        <div className="kt-shop-trust-item">
          <div className="kt-shop-trust-icon">
            <Headphones size={20} />
          </div>
          <div>
            <strong>Customer Support</strong>
            <small>Contact us for product assistance</small>
          </div>
        </div>
      </section>

      {/* PRODUCT SECTION */}
      <main className="kt-shop-content" id="kt-shop-products">
        <div className="kt-shop-section-heading">
          <div>
            <h2>Explore Our Products</h2>
            <p>Find the components you need for your next project.</p>
          </div>
        </div>

        <div className="kt-shop-tools">
          <div className="kt-shop-search">
            <Search size={19} color="#718096" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search components, products or SKU..."
              aria-label="Search products"
            />
          </div>

          <button
            className="kt-shop-refresh"
            onClick={() => loadProducts()}
            disabled={loading}
          >
            <RefreshCw
              size={15}
              className={loading ? 'kt-spin' : ''}
            />
            {loading ? 'Loading' : 'Refresh'}
          </button>
        </div>

        <div className="kt-shop-categories">
          {categories.map(item => (
            <button
              key={item}
              className={`kt-shop-category ${category === item ? 'active' : ''}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {!loading && !error && (
          <div className="kt-shop-results">
            <span>
              Showing {filteredProducts.length} product
              {filteredProducts.length === 1 ? '' : 's'}
            </span>

            {search && <span>Search: "{search}"</span>}
          </div>
        )}

        {loading ? (
          <div className="kt-shop-message">
            <LoaderCircle size={30} />
            <p>Loading products from KADRONIC inventory...</p>
          </div>
        ) : error ? (
          <div className="kt-shop-message">
            <AlertCircle size={30} />
            <p>Unable to load products: {error}</p>
            <button className="kt-add-button" onClick={() => loadProducts()}>
              Try Again
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="kt-shop-message">
            <Package size={34} />
            <p>No products found. Try another search or category.</p>
          </div>
        ) : (
          <div className="kt-shop-grid">
            {filteredProducts.map(product => {
              const stock = Math.max(0, Number(product.quantity) || 0);
              const price = Number(product.selling_price) || 0;
              const selectedQuantity = getCartQuantity(product.id);

              return (
                <article className="kt-product-card" key={product.id}>
                  <div className="kt-product-image">
                    {product.image_url ? (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        loading="lazy"
                        onError={e => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : (
                      <Package
                        size={45}
                        className="kt-product-placeholder"
                      />
                    )}

                    <span className={`kt-product-stock-tag ${stock <= 0 ? 'out' : ''}`}>
                      {stock > 0 ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>

                  <div className="kt-product-info">
                    <span className="kt-product-category">
                      {product.category || 'Component'}
                    </span>

                    <h3>{product.name}</h3>

                    <p className="kt-product-description">
                      {product.description ||
                        'Quality product from KADRONIC Technologies.'}
                    </p>

                    <div className="kt-product-bottom">
                      <div>
                        <div className="kt-product-price">
                          {price > 0 ? money(price) : 'Price on request'}
                        </div>

                        <div className="kt-product-stock">
                          {stock > 0
                            ? `${stock} ${product.unit || 'pcs'} available`
                            : 'Currently unavailable'}
                        </div>
                      </div>

                      {stock <= 0 ? (
                        <button className="kt-add-button" disabled>
                          Unavailable
                        </button>
                      ) : price <= 0 ? (
                        <button
                          className="kt-add-button"
                          onClick={() => askProductPrice(product)}
                        >
                          <MessageCircle
                            size={13}
                            style={{ verticalAlign: 'middle', marginRight: 5 }}
                          />
                          Ask Price
                        </button>
                      ) : selectedQuantity === 0 ? (
                        <button
                          className="kt-add-button"
                          onClick={() => addToCart(product)}
                        >
                          <ShoppingBag
                            size={13}
                            style={{ verticalAlign: 'middle', marginRight: 5 }}
                          />
                          Add
                        </button>
                      ) : (
                        <div className="kt-product-quantity">
                          <button
                            aria-label={`Decrease ${product.name} quantity`}
                            onClick={() => updateCartQuantity(product.id, -1)}
                          >
                            <Minus size={14} />
                          </button>

                          <strong>{selectedQuantity}</strong>

                          <button
                            aria-label={`Increase ${product.name} quantity`}
                            disabled={selectedQuantity >= stock}
                            onClick={() => addToCart(product)}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* FLOATING CART */}
      {!showCart && (
        <button
          className="kt-floating-cart"
          onClick={openCart}
          aria-label={`Open cart with ${cartCount} items`}
        >
          <span className="kt-floating-cart-icon">
            <ShoppingCart size={22} />
            <span className="kt-floating-cart-count">
              {cartCount}
            </span>
          </span>

          <span>View Cart</span>

          {cartCount > 0 && (
            <span className="kt-floating-cart-total">
              {money(cartTotal)}
            </span>
          )}
        </button>
      )}

      {/* CART DRAWER */}
      {showCart && (
        <div
          className="kt-shop-overlay"
          onClick={() => setShowCart(false)}
        >
          <section
            className="kt-shop-panel"
            onClick={e => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={showCheckout ? 'Checkout' : 'Shopping cart'}
          >
            <div className="kt-shop-panel-head">
              <div className="kt-panel-title">
                <div className="kt-panel-title-icon">
                  {showCheckout
                    ? <ShoppingBag size={21} />
                    : <ShoppingCart size={21} />}
                </div>

                <div>
                  <h2>{showCheckout ? 'Checkout' : 'Your Cart'}</h2>

                  <span className="kt-panel-subtitle">
                    {showCheckout
                      ? 'Complete your delivery details'
                      : `${cartCount} item${cartCount === 1 ? '' : 's'} in your shopping cart`}
                  </span>
                </div>
              </div>

              <button
                className="kt-shop-close"
                onClick={() => setShowCart(false)}
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            {!showCheckout ? (
              <div className="kt-cart-body">
                {cart.length === 0 ? (
                  <div className="kt-empty-cart">
                    <div className="kt-empty-cart-icon">
                      <ShoppingCart size={31} />
                    </div>

                    <h3>Your cart is empty</h3>

                    <p>
                      Explore our products and add something to your cart.
                    </p>

                    <button
                      className="kt-continue-shopping"
                      onClick={() => setShowCart(false)}
                    >
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="kt-cart-section-label">
                      <span>Selected Products</span>
                      <span>{cartCount} items</span>
                    </div>

                    {cart.map(item => {
                      const currentStock = Math.max(
                        0,
                        Number(
                          products.find(p => p.id === item.id)?.quantity ??
                          item.quantity
                        ) || 0
                      );

                      return (
                        <div className="kt-cart-item" key={item.id}>
                          <div className="kt-cart-image">
                            {item.image_url ? (
                              <img
                                src={item.image_url}
                                alt={item.name}
                                onError={e => {
                                  e.currentTarget.style.display = 'none';
                                }}
                              />
                            ) : (
                              <Package size={28} />
                            )}
                          </div>

                          <div className="kt-cart-item-info">
                            <h4>{item.name}</h4>

                            <small>
                              {item.sku ? `SKU: ${item.sku} · ` : ''}
                              {money(item.selling_price)} each
                            </small>

                            <div className="kt-cart-item-controls">
                              <div className="kt-quantity">
                                <button
                                  aria-label={`Decrease ${item.name}`}
                                  onClick={() =>
                                    updateCartQuantity(item.id, -1)
                                  }
                                >
                                  <Minus size={13} />
                                </button>

                                <strong>{item.quantity}</strong>

                                <button
                                  aria-label={`Increase ${item.name}`}
                                  disabled={item.quantity >= currentStock}
                                  onClick={() =>
                                    updateCartQuantity(item.id, 1)
                                  }
                                >
                                  <Plus size={13} />
                                </button>
                              </div>

                              <button
                                className="kt-remove-item"
                                aria-label={`Remove ${item.name}`}
                                onClick={() => removeFromCart(item.id)}
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </div>

                          <strong className="kt-cart-item-price">
                            {money(
                              Number(item.selling_price) * item.quantity
                            )}
                          </strong>
                        </div>
                      );
                    })}

                    <div className="kt-cart-summary">
                      <h3 className="kt-summary-heading">
                        Order Summary
                      </h3>

                      <div className="kt-summary-row">
                        <span>Products ({cartCount} items)</span>
                        <strong>{money(cartTotal)}</strong>
                      </div>

                      <div className="kt-summary-row">
                        <span>Delivery charges</span>
                        <strong>Confirmed later</strong>
                      </div>

                      <div className="kt-summary-divider" />

                      <div className="kt-cart-total">
                        <span>Subtotal</span>
                        <strong>{money(cartTotal)}</strong>
                      </div>

                      <div className="kt-delivery-note">
                        <ShieldCheck size={17} />
                        <span>
                          Final delivery charges and payment details will
                          be confirmed by our team before your order is
                          finalized.
                        </span>
                      </div>
                    </div>

                    <button
                      className="kt-checkout-button"
                      onClick={() => setShowCheckout(true)}
                    >
                      Proceed to Checkout
                      <ArrowRight size={18} />
                    </button>
                  </>
                )}
              </div>
            ) : (
              <form
                className="kt-checkout-form"
                onSubmit={sendOrder}
              >
                <p className="kt-checkout-intro">
                  Please provide your contact and delivery details.
                  Our team will contact you to confirm your order.
                </p>

                <label htmlFor="kt-customer-name">Full Name *</label>
                <input
                  id="kt-customer-name"
                  required
                  autoComplete="name"
                  value={customer.name}
                  onChange={e => updateCustomer('name', e.target.value)}
                  placeholder="Enter your full name"
                />

                <div className="kt-form-row">
                  <div>
                    <label htmlFor="kt-customer-phone">Phone Number *</label>
                    <input
                      id="kt-customer-phone"
                      required
                      type="tel"
                      autoComplete="tel"
                      value={customer.phone}
                      onChange={e => updateCustomer('phone', e.target.value)}
                      placeholder="Contact number"
                    />
                  </div>

                  <div>
                    <label htmlFor="kt-customer-email">Email Address</label>
                    <input
                      id="kt-customer-email"
                      type="email"
                      autoComplete="email"
                      value={customer.email}
                      onChange={e => updateCustomer('email', e.target.value)}
                      placeholder="Email (optional)"
                    />
                  </div>
                </div>

                <label htmlFor="kt-customer-address">
                  House / Building / Street Address *
                </label>
                <textarea
                  id="kt-customer-address"
                  required
                  autoComplete="street-address"
                  value={customer.address}
                  onChange={e => updateCustomer('address', e.target.value)}
                  placeholder="House number, building name, street and area"
                />

                <label htmlFor="kt-customer-landmark">Landmark</label>
                <input
                  id="kt-customer-landmark"
                  value={customer.landmark}
                  onChange={e => updateCustomer('landmark', e.target.value)}
                  placeholder="Nearby landmark (optional)"
                />

                <div className="kt-form-row">
                  <div>
                    <label htmlFor="kt-customer-pin">PIN / ZIP Code *</label>
                    <input
                      id="kt-customer-pin"
                      required
                      autoComplete="postal-code"
                      value={customer.pin}
                      onChange={e => updateCustomer('pin', e.target.value)}
                      placeholder="PIN code"
                    />
                  </div>

                  <div>
                    <label htmlFor="kt-customer-city">City *</label>
                    <input
                      id="kt-customer-city"
                      required
                      autoComplete="address-level2"
                      value={customer.city}
                      onChange={e => updateCustomer('city', e.target.value)}
                      placeholder="City"
                    />
                  </div>
                </div>

                <label htmlFor="kt-customer-state">State *</label>
                <input
                  id="kt-customer-state"
                  required
                  autoComplete="address-level1"
                  value={customer.state}
                  onChange={e => updateCustomer('state', e.target.value)}
                  placeholder="State"
                />

                <label htmlFor="kt-customer-country">Country *</label>
                <input
                  id="kt-customer-country"
                  required
                  autoComplete="country-name"
                  value={customer.country}
                  onChange={e => updateCustomer('country', e.target.value)}
                  placeholder="Country"
                />

                <label htmlFor="kt-customer-notes">Order Notes</label>
                <textarea
                  id="kt-customer-notes"
                  value={customer.notes}
                  onChange={e => updateCustomer('notes', e.target.value)}
                  placeholder="Additional delivery instructions or requests (optional)"
                />

                <div className="kt-cart-summary">
                  <div className="kt-summary-row">
                    <span>Items ({cartCount})</span>
                    <strong>{money(cartTotal)}</strong>
                  </div>

                  <div className="kt-cart-total">
                    <span>Order total</span>
                    <strong>{money(cartTotal)}</strong>
                  </div>
                </div>

                <button
                  className="kt-checkout-button"
                  type="submit"
                  disabled={!cart.length}
                >
                  <MessageCircle size={18} />
                  Send Order Request on WhatsApp
                </button>

                <p className="kt-form-note">
                  Your order is a request, not a confirmed purchase.
                  Our team will contact you to confirm stock availability,
                  delivery charges and payment details.
                </p>

                <button
                  type="button"
                  className="kt-back-cart"
                  onClick={() => setShowCheckout(false)}
                >
                  <ArrowLeft
                    size={15}
                    style={{
                      verticalAlign: 'middle',
                      marginRight: 7
                    }}
                  />
                  Back to Cart
                </button>
              </form>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
