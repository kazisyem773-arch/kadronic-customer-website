import React, { useEffect, useMemo, useState } from 'react';
import { supabase } from './supabase';
import {
  Search, ShoppingCart, Plus, Minus, X, ArrowLeft,
  Package, LoaderCircle, MessageCircle, RefreshCw,
  Trash2, ShieldCheck, ArrowRight, ShoppingBag
} from 'lucide-react';

const WHATSAPP_NUMBER = '918050111705';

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

  async function loadProducts() {
    setLoading(true);
    setError('');

    const { data, error } = await supabase
      .from('customer_components')
      .select('*')
      .order('name', { ascending: true });

    if (error) {
      setError(error.message);
      setProducts([]);
    } else {
      setProducts(data || []);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadProducts();

    const channel = supabase
      .channel('customer-shop-inventory')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'components' },
        loadProducts
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const categories = useMemo(() => [
    'All',
    ...new Set(products.map(p => p.category).filter(Boolean))
  ], [products]);

  const filteredProducts = products.filter(product => {
    const matchesCategory =
      category === 'All' || product.category === category;

    const term = search.toLowerCase();

    const matchesSearch =
      (product.name || '').toLowerCase().includes(term) ||
      (product.sku || '').toLowerCase().includes(term) ||
      (product.description || '').toLowerCase().includes(term);

    return matchesCategory && matchesSearch;
  });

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
    const stock = Number(product.quantity || 0);

    if (stock <= 0) return;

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
          const stock = Number(product?.quantity ?? item.quantity);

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

  function sendOrder(event) {
    event.preventDefault();

    if (!cart.length) return;

    const invalidStockItem = cart.find(item => {
      const product = products.find(p => p.id === item.id);
      return !product || item.quantity > Number(product.quantity || 0);
    });

    if (invalidStockItem) {
      alert(
        `The available stock for ${invalidStockItem.name} has changed. Please update your cart before sending the request.`
      );
      loadProducts();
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

    const encodedMessage = encodeURIComponent(message);

    const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(
      navigator.userAgent
    );

    const whatsappUrl = isMobile
      ? `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedMessage}`
      : `https://web.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedMessage}`;

    const whatsappWindow = window.open(whatsappUrl, '_blank');

    if (!whatsappWindow) {
      window.location.href = whatsappUrl;
    }
  }

  return (
    <div className="kt-shop-page">
      <style>{`
        .kt-shop-page {
          min-height: 100vh;
          background: #f5f8fc;
          color: #17243b;
          font-family: 'DM Sans', sans-serif;
          padding-bottom: 70px;
        }

        .kt-shop-page * {
          box-sizing: border-box;
        }

        /* PROFESSIONAL HEADER */

        .kt-shop-top {
          position: relative;
          z-index: 10;
          min-height: 91px;
          background: #ffffff;
          padding: 13px 6%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          border-bottom: 1px solid #e8edf4;
          box-shadow: 0 4px 18px rgba(16, 33, 60, .035);
        }

        .kt-shop-brand {
          display: inline-flex;
          align-items: center;
          gap: 13px;
          text-decoration: none;
          min-width: 0;
        }

        .kt-shop-logo {
          width: 59px;
          height: 59px;
          object-fit: contain;
          display: block;
          flex-shrink: 0;
        }

        .kt-shop-brand-name {
          display: flex;
          flex-direction: column;
          justify-content: center;
          color: #10213c;
          font-family: 'Space Grotesk', sans-serif;
          font-size: 23px;
          font-weight: 800;
          line-height: 1;
          letter-spacing: 1.1px;
        }

        .kt-shop-brand-name small {
          margin-top: 7px;
          color: #3979ae;
          font-family: 'DM Sans', sans-serif;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 3.5px;
        }

        .kt-shop-cart {
          border: 1px solid #dce6f1;
          border-radius: 12px;
          background: #f5f9fd;
          color: #10213c;
          padding: 12px 18px;
          display: flex;
          align-items: center;
          gap: 9px;
          font-weight: 800;
          cursor: pointer;
          transition: all .2s ease;
        }

        .kt-shop-cart:hover {
          background: #eaf3fb;
          border-color: #b8d3eb;
          transform: translateY(-2px);
        }

        /* HERO SECTION */

        .kt-shop-hero {
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(
              circle at 85% 20%,
              rgba(87, 169, 225, .19),
              transparent 31%
            ),
            linear-gradient(115deg, #ffffff 0%, #f1f7fd 55%, #e8f3fc 100%);
          color: #10213c;
          padding: 53px 6% 58px;
          border-bottom: 1px solid #e4edf6;
        }

        .kt-shop-hero::after {
          content: '';
          position: absolute;
          width: 270px;
          height: 270px;
          right: 8%;
          top: -155px;
          border: 1px solid rgba(38, 113, 174, .12);
          border-radius: 50%;
          box-shadow:
            0 0 0 28px rgba(38, 113, 174, .035),
            0 0 0 58px rgba(38, 113, 174, .025);
          pointer-events: none;
        }

        .kt-shop-hero-inner {
          position: relative;
          z-index: 1;
          max-width: 1250px;
          margin: auto;
        }

        .kt-shop-back {
          color: #3979ae;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
          display: inline-flex;
          gap: 8px;
          align-items: center;
          margin-bottom: 25px;
          padding: 9px 14px;
          border: 1px solid #d8e6f3;
          background: rgba(255,255,255,.8);
          border-radius: 30px;
          transition: all .2s ease;
        }

        .kt-shop-back:hover {
          color: #10213c;
          background: white;
          border-color: #a9c9e5;
          transform: translateX(-3px);
        }

        .kt-shop-hero h1 {
          max-width: 700px;
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(34px, 5vw, 52px);
          font-weight: 800;
          line-height: 1.12;
          margin: 0 0 15px;
          letter-spacing: -1.8px;
          color: #10213c;
        }

        .kt-shop-hero p {
          max-width: 650px;
          color: #647b95;
          margin: 0;
          font-size: 16px;
          line-height: 1.8;
        }

        .kt-shop-content {
          max-width: 1250px;
          margin: auto;
          padding: 34px 22px;
        }

        .kt-shop-tools {
          display: flex;
          gap: 13px;
          flex-wrap: wrap;
          margin-bottom: 22px;
        }

        .kt-shop-search {
          flex: 1;
          min-width: 220px;
          display: flex;
          align-items: center;
          gap: 10px;
          background: white;
          border: 1px solid #e0e6ef;
          border-radius: 12px;
          padding: 0 15px;
        }

        .kt-shop-search input {
          width: 100%;
          border: 0;
          outline: 0;
          padding: 14px 0;
          font: inherit;
          background: transparent;
        }

        .kt-shop-categories {
          display: flex;
          gap: 9px;
          overflow-x: auto;
          padding-bottom: 15px;
          margin-bottom: 18px;
        }

        .kt-shop-category {
          white-space: nowrap;
          border: 1px solid #dce4ef;
          background: white;
          color: #35445c;
          padding: 9px 16px;
          border-radius: 30px;
          cursor: pointer;
          font: inherit;
          font-size: 13px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
        }

        .kt-shop-category.active {
          background: #1769aa;
          color: white;
          border-color: #1769aa;
        }

        .kt-shop-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(225px, 1fr));
          gap: 20px;
        }

        .kt-product-card {
          background: white;
          border: 1px solid #e7ebf2;
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform .2s, box-shadow .2s;
        }

        .kt-product-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px #142d4b12;
        }

        .kt-product-image {
          height: 190px;
          background: #edf2f8;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .kt-product-image img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .kt-product-placeholder { color: #94a3b8; }

        .kt-product-info {
          padding: 17px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .kt-product-category {
          color: #1769aa;
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: .7px;
        }

        .kt-product-info h3 {
          margin: 8px 0;
          font-size: 16px;
          line-height: 1.4;
        }

        .kt-product-description {
          color: #718096;
          font-size: 12px;
          line-height: 1.5;
          min-height: 36px;
          margin: 0 0 12px;
        }

        .kt-product-bottom {
          margin-top: auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
        }

        .kt-product-price {
          font-weight: 800;
          font-size: 17px;
        }

        .kt-product-stock {
          color: #64748b;
          font-size: 11px;
          margin-top: 5px;
        }

        .kt-add-button {
          background: #1769aa;
          color: white;
          border: 0;
          border-radius: 9px;
          padding: 10px 12px;
          font-weight: 700;
          cursor: pointer;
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
          width: 29px;
          height: 29px;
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
          font-size: 13px;
        }

        .kt-shop-message {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 14px;
          padding: 35px 20px;
          text-align: center;
          color: #64748b;
        }

        /* FLOATING CART */

        .kt-floating-cart {
          position: fixed;
          right: 28px;
          bottom: 28px;
          z-index: 900;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          min-height: 60px;
          padding: 0 23px;
          border: 0;
          border-radius: 50px;
          color: white;
          background: linear-gradient(135deg, #1769aa, #104b80);
          box-shadow: 0 9px 28px #123c6650;
          cursor: pointer;
          font: inherit;
          font-weight: 800;
          font-size: 14px;
          transition: transform .2s, box-shadow .2s;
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
          top: -11px;
          right: -12px;
          min-width: 21px;
          height: 21px;
          padding: 0 5px;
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
          font-size: 13px;
        }

        @keyframes kt-cart-appear {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* CART OVERLAY AND DRAWER */

        .kt-shop-overlay {
          position: fixed;
          inset: 0;
          background: rgba(8, 20, 39, .62);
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
          width: min(510px, 100%);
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
          padding: 23px 25px;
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
          font-size: 21px;
          color: #10213c;
          letter-spacing: -.5px;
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
          transition: background .2s, transform .2s;
        }

        .kt-shop-close:hover {
          background: #e1e8f1;
          transform: rotate(90deg);
        }

        .kt-cart-body {
          padding: 23px 25px 35px;
        }

        .kt-cart-section-label {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
          color: #64748b;
          font-size: 12px;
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
          gap: 14px;
          padding: 15px;
          margin-bottom: 12px;
          background: white;
          border: 1px solid #e8edf4;
          border-radius: 15px;
          transition: box-shadow .2s, border-color .2s;
        }

        .kt-cart-item:hover {
          border-color: #d3e4f4;
          box-shadow: 0 5px 18px #10213c08;
        }

        .kt-cart-image {
          width: 76px;
          height: 76px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          overflow: hidden;
          border-radius: 11px;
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
          font-size: 14px;
          line-height: 1.4;
          overflow-wrap: anywhere;
        }

        .kt-cart-item small {
          display: block;
          color: #8190a3;
          font-size: 11px;
        }

        .kt-cart-item-price {
          color: #10213c;
          font-size: 14px;
          font-weight: 800;
          white-space: nowrap;
          margin-left: 5px;
        }

        .kt-cart-item-controls {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 11px;
        }

        .kt-quantity {
          display: inline-flex;
          align-items: center;
          gap: 0;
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
          transition: background .2s;
        }

        .kt-remove-item:hover {
          background: #ffe0e0;
        }

        .kt-empty-cart {
          background: white;
          border: 1px dashed #cbd7e5;
          border-radius: 18px;
          text-align: center;
          padding: 45px 20px;
          margin-top: 10px;
        }

        .kt-empty-cart-icon {
          width: 68px;
          height: 68px;
          margin: 0 auto 16px;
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
          font-size: 13px;
          margin: 0 0 20px;
        }

        .kt-continue-shopping {
          border: 0;
          border-radius: 10px;
          padding: 11px 18px;
          background: #1769aa;
          color: white;
          font: inherit;
          font-weight: 700;
          cursor: pointer;
        }

        .kt-cart-summary {
          margin-top: 22px;
          padding: 20px;
          border: 1px solid #e5ebf3;
          border-radius: 16px;
          background: white;
        }

        .kt-summary-heading {
          color: #17243b;
          font-size: 15px;
          font-weight: 800;
          margin: 0 0 17px;
        }

        .kt-summary-row {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          margin: 12px 0;
          color: #718096;
          font-size: 13px;
        }

        .kt-summary-row strong {
          color: #34445b;
          font-weight: 700;
        }

        .kt-summary-divider {
          height: 1px;
          background: #e8edf4;
          margin: 16px 0;
        }

        .kt-cart-total {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          color: #10213c;
          font-size: 16px;
          font-weight: 900;
        }

        .kt-cart-total strong {
          color: #1769aa;
          font-size: 21px;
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
          font-size: 11px;
          line-height: 1.6;
        }

        .kt-delivery-note svg {
          flex-shrink: 0;
          color: #1769aa;
          margin-top: 1px;
        }

        .kt-checkout-button {
          width: 100%;
          min-height: 52px;
          margin-top: 18px;
          border: 0;
          background: linear-gradient(135deg, #1769aa, #104b80);
          color: white;
          padding: 14px 18px;
          border-radius: 12px;
          font: inherit;
          font-weight: 800;
          cursor: pointer;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          box-shadow: 0 6px 17px #1769aa28;
          transition: transform .2s, box-shadow .2s;
        }

        .kt-checkout-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 22px #1769aa40;
        }

        .kt-checkout-button:disabled {
          opacity: .6;
          cursor: not-allowed;
        }

        .kt-checkout-form {
          padding: 23px 25px 35px;
        }

        .kt-checkout-intro {
          margin: 0 0 20px;
          padding: 14px;
          border-radius: 12px;
          background: #edf5fc;
          color: #55708c;
          font-size: 12px;
          line-height: 1.7;
        }

        .kt-checkout-form label {
          display: block;
          color: #34445b;
          font-size: 12px;
          font-weight: 800;
          margin: 17px 0 7px;
        }

        .kt-checkout-form input,
        .kt-checkout-form textarea,
        .kt-checkout-form select {
          width: 100%;
          border: 1px solid #dce4ef;
          border-radius: 10px;
          padding: 12px 13px;
          font: inherit;
          font-size: 13px;
          outline: none;
          background: white;
          color: #17243b;
          transition: border .2s, box-shadow .2s;
        }

        .kt-checkout-form textarea {
          min-height: 85px;
          resize: vertical;
        }

        .kt-checkout-form input:focus,
        .kt-checkout-form textarea:focus,
        .kt-checkout-form select:focus {
          border-color: #1769aa;
          box-shadow: 0 0 0 3px #1769aa18;
        }

        .kt-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .kt-form-note {
          font-size: 11px;
          color: #8190a3;
          line-height: 1.7;
          text-align: center;
          margin-top: 14px;
        }

        .kt-back-cart {
          width: 100%;
          margin-top: 12px;
          padding: 12px;
          background: white;
          border: 1px solid #dce4ef;
          border-radius: 10px;
          color: #34445b;
          font: inherit;
          font-weight: 700;
          cursor: pointer;
        }

        /* MOBILE RESPONSIVE */

        @media (max-width: 600px) {
          .kt-shop-top {
            min-height: 76px;
            padding: 10px 15px;
            gap: 10px;
          }

          .kt-shop-brand {
            gap: 9px;
          }

          .kt-shop-logo {
            width: 46px;
            height: 46px;
          }

          .kt-shop-brand-name {
            font-size: 17px;
            letter-spacing: .5px;
          }

          .kt-shop-brand-name small {
            font-size: 8px;
            letter-spacing: 2.5px;
            margin-top: 5px;
          }

          .kt-shop-cart {
            padding: 10px 12px;
            font-size: 12px;
            gap: 6px;
          }

          .kt-shop-content {
            padding: 22px 14px;
          }

          .kt-shop-hero {
            padding: 34px 20px 39px;
          }

          .kt-shop-hero h1 {
            font-size: clamp(31px, 8vw, 39px);
            letter-spacing: -1px;
          }

          .kt-shop-hero p {
            font-size: 14px;
            line-height: 1.7;
          }

          .kt-shop-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 11px;
          }

          .kt-product-image {
            height: 135px;
          }

          .kt-product-info {
            padding: 12px;
          }

          .kt-product-info h3 {
            font-size: 14px;
          }

          .kt-product-price {
            font-size: 14px;
          }

          .kt-add-button {
            padding: 8px;
            font-size: 11px;
          }

          .kt-product-bottom {
            align-items: flex-start;
            flex-direction: column;
          }

          .kt-product-quantity {
            align-self: flex-start;
          }

          .kt-form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .kt-floating-cart {
            right: 16px;
            bottom: 18px;
            min-height: 56px;
            padding: 0 18px;
            gap: 10px;
          }

          .kt-shop-panel-head {
            padding: 18px 17px;
          }

          .kt-cart-body {
            padding: 18px 15px 28px;
          }

          .kt-checkout-form {
            padding: 18px 17px 30px;
          }

          .kt-cart-item {
            gap: 10px;
            padding: 11px;
          }

          .kt-cart-image {
            width: 62px;
            height: 62px;
          }

          .kt-cart-item h4 {
            font-size: 12px;
          }

          .kt-cart-item-price {
            font-size: 12px;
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

      {/* PROFESSIONAL KADRONIC HEADER */}

      <header className="kt-shop-top">
        <a className="kt-shop-brand" href="/" aria-label="KADRONIC Technologies Home">
          <img
            src="/kadronic-k.webp"
            alt="KADRONIC K logo"
            className="kt-shop-logo"
          />

          <span className="kt-shop-brand-name">
            KADRONIC
            <small>TECHNOLOGIES</small>
          </span>
        </a>

        <button className="kt-shop-cart" onClick={openCart}>
          <ShoppingCart size={19} />
          Cart ({cartCount})
        </button>
      </header>

      {/* SHOP HERO */}

      <section className="kt-shop-hero">
        <div className="kt-shop-hero-inner">
          <a className="kt-shop-back" href="/">
            <ArrowLeft size={16} />
            Back to Home
          </a>

          <h1>Explore Our Products</h1>

          <p>
            Discover electronics components and technical products from KADRONIC Technologies.
          </p>
        </div>
      </section>

      <main className="kt-shop-content">
        <div className="kt-shop-tools">
          <div className="kt-shop-search">
            <Search size={19} color="#718096" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search components, products or SKU..."
            />
          </div>

          <button className="kt-shop-category" onClick={loadProducts}>
            <RefreshCw size={15} />
            Refresh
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

        {loading ? (
          <div className="kt-shop-message">
            <LoaderCircle size={28} />
            <p>Loading products...</p>
          </div>
        ) : error ? (
          <div className="kt-shop-message">
            <p>Unable to load products: {error}</p>
            <button className="kt-add-button" onClick={loadProducts}>
              Try again
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="kt-shop-message">
            <Package size={30} />
            <p>No products found.</p>
          </div>
        ) : (
          <div className="kt-shop-grid">
            {filteredProducts.map(product => {
              const stock = Number(product.quantity || 0);
              const price = Number(product.selling_price || 0);
              const selectedQuantity = getCartQuantity(product.id);

              return (
                <article className="kt-product-card" key={product.id}>
                  <div className="kt-product-image">
                    {product.image_url ? (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        loading="lazy"
                      />
                    ) : (
                      <Package size={45} className="kt-product-placeholder" />
                    )}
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
                            : 'Out of Stock'}
                        </div>
                      </div>

                      {stock <= 0 ? (
                        <button className="kt-add-button" disabled>
                          Unavailable
                        </button>
                      ) : price <= 0 ? (
                        <button className="kt-add-button" disabled>
                          Ask Price
                        </button>
                      ) : selectedQuantity === 0 ? (
                        <button
                          className="kt-add-button"
                          onClick={() => addToCart(product)}
                        >
                          Add to Cart
                        </button>
                      ) : (
                        <div className="kt-product-quantity">
                          <button
                            aria-label={`Decrease ${product.name} quantity`}
                            onClick={() => updateCartQuantity(product.id, -1)}
                          >
                            <Minus size={15} />
                          </button>

                          <strong>{selectedQuantity}</strong>

                          <button
                            aria-label={`Increase ${product.name} quantity`}
                            disabled={selectedQuantity >= stock}
                            onClick={() => addToCart(product)}
                          >
                            <Plus size={15} />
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
            <ShoppingCart size={23} />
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
                      const currentStock = Number(
                        products.find(p => p.id === item.id)?.quantity ??
                        item.quantity
                      );

                      return (
                        <div className="kt-cart-item" key={item.id}>
                          <div className="kt-cart-image">
                            {item.image_url ? (
                              <img
                                src={item.image_url}
                                alt={item.name}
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

                <label>Full Name *</label>
                <input
                  required
                  autoComplete="name"
                  value={customer.name}
                  onChange={e => updateCustomer('name', e.target.value)}
                  placeholder="Enter your full name"
                />

                <div className="kt-form-row">
                  <div>
                    <label>Phone Number *</label>
                    <input
                      required
                      type="tel"
                      autoComplete="tel"
                      value={customer.phone}
                      onChange={e => updateCustomer('phone', e.target.value)}
                      placeholder="Contact number"
                    />
                  </div>

                  <div>
                    <label>Email Address</label>
                    <input
                      type="email"
                      autoComplete="email"
                      value={customer.email}
                      onChange={e => updateCustomer('email', e.target.value)}
                      placeholder="Email (optional)"
                    />
                  </div>
                </div>

                <label>House / Building / Street Address *</label>
                <textarea
                  required
                  autoComplete="street-address"
                  value={customer.address}
                  onChange={e => updateCustomer('address', e.target.value)}
                  placeholder="House number, building name, street and area"
                />

                <label>Landmark</label>
                <input
                  value={customer.landmark}
                  onChange={e => updateCustomer('landmark', e.target.value)}
                  placeholder="Nearby landmark (optional)"
                />

                <div className="kt-form-row">
                  <div>
                    <label>PIN / ZIP Code *</label>
                    <input
                      required
                      autoComplete="postal-code"
                      value={customer.pin}
                      onChange={e => updateCustomer('pin', e.target.value)}
                      placeholder="PIN code"
                    />
                  </div>

                  <div>
                    <label>City *</label>
                    <input
                      required
                      autoComplete="address-level2"
                      value={customer.city}
                      onChange={e => updateCustomer('city', e.target.value)}
                      placeholder="City"
                    />
                  </div>
                </div>

                <label>State *</label>
                <input
                  required
                  autoComplete="address-level1"
                  value={customer.state}
                  onChange={e => updateCustomer('state', e.target.value)}
                  placeholder="State"
                />

                <label>Country *</label>
                <input
                  required
                  autoComplete="country-name"
                  value={customer.country}
                  onChange={e => updateCustomer('country', e.target.value)}
                  placeholder="Country"
                />

                <label>Order Notes</label>
                <textarea
                  value={customer.notes}
                  onChange={e => updateCustomer('notes', e.target.value)}
                  placeholder="Any additional delivery instructions or requests (optional)"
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
                    style={{ verticalAlign: 'middle', marginRight: 7 }}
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
