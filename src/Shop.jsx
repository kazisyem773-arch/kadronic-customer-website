import React, { useEffect, useMemo, useState } from 'react';
import { supabase } from './supabase';
import {
  Search, ShoppingCart, Plus, Minus, X, ArrowLeft,
  Package, LoaderCircle, MessageCircle, RefreshCw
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

    // Use WhatsApp Web on desktop and WhatsApp API on mobile.
    const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(
      navigator.userAgent
    );

    const whatsappUrl = isMobile
      ? `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedMessage}`
      : `https://web.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedMessage}`;

    const whatsappWindow = window.open(
      whatsappUrl,
      '_blank'
    );

    if (!whatsappWindow) {
      window.location.href = whatsappUrl;
    }
  }

  return (
    <div className="kt-shop-page">
      <style>{`
        .kt-shop-page {
          min-height: 100vh;
          background: #f6f8fc;
          color: #17243b;
          font-family: 'DM Sans', sans-serif;
          padding-bottom: 50px;
        }
        .kt-shop-top {
          background: #10213c;
          color: white;
          padding: 18px 6%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
        }
        .kt-shop-brand {
          font-size: 21px;
          font-weight: 800;
          letter-spacing: -.5px;
        }
        .kt-shop-brand span { color: #55b6ff; }
        .kt-shop-cart {
          border: 0;
          border-radius: 12px;
          background: #fff;
          color: #10213c;
          padding: 11px 17px;
          display: flex;
          align-items: center;
          gap: 9px;
          font-weight: 700;
          cursor: pointer;
        }
        .kt-shop-hero {
          background: linear-gradient(120deg, #10213c, #174b79);
          color: white;
          padding: 55px 6% 45px;
        }
        .kt-shop-hero h1 {
          font-size: clamp(30px, 5vw, 48px);
          margin: 0 0 12px;
          letter-spacing: -1.5px;
        }
        .kt-shop-hero p {
          color: #d5e5f7;
          margin: 0;
          font-size: 16px;
        }
        .kt-shop-content {
          max-width: 1250px;
          margin: auto;
          padding: 30px 22px;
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
        .kt-shop-overlay {
          position: fixed;
          inset: 0;
          background: #0b172b88;
          z-index: 1000;
          display: flex;
          justify-content: flex-end;
        }
        .kt-shop-panel {
          background: white;
          width: min(460px, 100%);
          height: 100%;
          overflow-y: auto;
          padding: 25px;
          box-sizing: border-box;
        }
        .kt-shop-panel-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        .kt-shop-panel-head h2 { margin: 0; }
        .kt-shop-close {
          border: 0;
          background: #eef2f7;
          border-radius: 9px;
          padding: 9px;
          cursor: pointer;
        }
        .kt-cart-item {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          border-bottom: 1px solid #e8edf4;
          padding: 15px 0;
        }
        .kt-cart-item h4 { margin: 0 0 6px; }
        .kt-cart-item small { color: #64748b; }
        .kt-quantity {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-top: 10px;
        }
        .kt-quantity button {
          border: 1px solid #dce4ef;
          background: white;
          border-radius: 7px;
          padding: 5px 7px;
          cursor: pointer;
        }
        .kt-cart-total {
          display: flex;
          justify-content: space-between;
          font-size: 19px;
          font-weight: 800;
          margin: 25px 0;
        }
        .kt-checkout-button {
          width: 100%;
          border: 0;
          background: #1769aa;
          color: white;
          padding: 14px;
          border-radius: 10px;
          font: inherit;
          font-weight: 800;
          cursor: pointer;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 9px;
        }
        .kt-checkout-button:disabled {
          opacity: .6;
          cursor: not-allowed;
        }
        .kt-checkout-form label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          margin: 17px 0 7px;
        }
        .kt-checkout-form input,
        .kt-checkout-form textarea,
        .kt-checkout-form select {
          width: 100%;
          box-sizing: border-box;
          border: 1px solid #dce4ef;
          border-radius: 9px;
          padding: 12px;
          font: inherit;
          outline-color: #1769aa;
          background: white;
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
          font-size: 12px;
          color: #64748b;
          line-height: 1.6;
        }
        .kt-shop-back {
          color: white;
          text-decoration: none;
          font-size: 13px;
          display: inline-flex;
          gap: 7px;
          align-items: center;
          margin-bottom: 22px;
        }
        @media (max-width: 600px) {
          .kt-shop-content { padding: 22px 14px; }
          .kt-shop-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 11px; }
          .kt-product-image { height: 135px; }
          .kt-product-info { padding: 12px; }
          .kt-product-info h3 { font-size: 14px; }
          .kt-product-price { font-size: 14px; }
          .kt-add-button { padding: 8px; font-size: 11px; }
          .kt-shop-hero { padding: 35px 20px; }
          .kt-product-bottom { align-items: flex-start; flex-direction: column; }
          .kt-product-quantity { align-self: flex-start; }
          .kt-form-row { grid-template-columns: 1fr; gap: 0; }
        }
      `}</style>

      <header className="kt-shop-top">
        <div className="kt-shop-brand">
          KADRONIC <span>TECHNOLOGIES</span>
        </div>

        <button
          className="kt-shop-cart"
          onClick={() => {
            setShowCart(true);
            setShowCheckout(false);
          }}
        >
          <ShoppingCart size={19} />
          Cart ({cartCount})
        </button>
      </header>

      <section className="kt-shop-hero">
        <a className="kt-shop-back" href="/">
          <ArrowLeft size={16} /> Back to Home
        </a>

        <h1>Explore Our Products</h1>
        <p>
          Discover electronics components and technical products from KADRONIC Technologies.
        </p>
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
            <RefreshCw size={15} /> Refresh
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
              <h2>{showCheckout ? 'Checkout' : 'Your Cart'}</h2>

              <button
                className="kt-shop-close"
                onClick={() => setShowCart(false)}
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            {!showCheckout ? (
              <>
                {cart.length === 0 ? (
                  <div className="kt-shop-message">
                    Your cart is empty.
                  </div>
                ) : (
                  cart.map(item => (
                    <div className="kt-cart-item" key={item.id}>
                      <div>
                        <h4>{item.name}</h4>
                        <small>{money(item.selling_price)} each</small>

                        <div className="kt-quantity">
                          <button
                            aria-label={`Decrease ${item.name}`}
                            onClick={() => updateCartQuantity(item.id, -1)}
                          >
                            <Minus size={14} />
                          </button>

                          {item.quantity}

                          <button
                            aria-label={`Increase ${item.name}`}
                            disabled={
                              item.quantity >=
                              Number(
                                products.find(p => p.id === item.id)?.quantity ??
                                item.quantity
                              )
                            }
                            onClick={() => updateCartQuantity(item.id, 1)}
                          >
                            <Plus size={14} />
                          </button>

                          <button
                            aria-label={`Remove ${item.name}`}
                            onClick={() => removeFromCart(item.id)}
                          >
                            <X size={14} />
                          </button>
                        </div>
                      </div>

                      <strong>
                        {money(
                          Number(item.selling_price) * item.quantity
                        )}
                      </strong>
                    </div>
                  ))
                )}

                {cart.length > 0 && (
                  <>
                    <div className="kt-cart-total">
                      <span>Total</span>
                      <span>{money(cartTotal)}</span>
                    </div>

                    <button
                      className="kt-checkout-button"
                      onClick={() => setShowCheckout(true)}
                    >
                      Proceed to Checkout
                    </button>
                  </>
                )}
              </>
            ) : (
              <form
                className="kt-checkout-form"
                onSubmit={sendOrder}
              >
                <p>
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

                <div className="kt-cart-total">
                  <span>Order total</span>
                  <span>{money(cartTotal)}</span>
                </div>

                <button
                  className="kt-checkout-button"
                  type="submit"
                >
                  <MessageCircle size={17} />
                  Send Order Request on WhatsApp
                </button>

                <p className="kt-form-note">
                  Your order is a request, not a confirmed purchase.
                  Our team will contact you to confirm stock availability,
                  delivery charges and payment details.
                </p>

                <button
                  type="button"
                  className="kt-shop-category"
                  onClick={() => setShowCheckout(false)}
                >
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
