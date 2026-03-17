import React, { useEffect, useState } from 'react';
import { StorageService } from '../services/storage';
import { formatIDR, generateUUID } from '../utils';
import { ShoppingCart, Search, Plus, Trash2 } from 'lucide-react';
import '../styles/pos.css';

const POS = () => {
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [cart, setCart] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [search, setSearch] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');

  useEffect(() => {
    setProducts(StorageService.getProducts());
    setCustomers(StorageService.getCustomers());
  }, []);

  const addToCart = (product) => {
    const existing = cart.find(item => item.productId === product.id);
    if (existing) {
      if (existing.quantity < product.stock) {
        setCart(cart.map(item =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1, subtotal: (item.quantity + 1) * item.price }
            : item
        ));
      }
    } else {
      setCart([...cart, {
        productId: product.id,
        name: product.name,
        quantity: 1,
        price: product.retailPrice,
        priceType: 'retail',
        subtotal: product.retailPrice
      }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.productId !== productId));
  };

  const calculateTotal = () => {
    const subtotal = cart.reduce((sum, item) => sum + item.subtotal, 0);
    const tax = Math.round(subtotal * 0.1);
    const total = subtotal + tax;
    return { subtotal, tax, total };
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Keranjang kosong');
      return;
    }

    const { subtotal, tax, total } = calculateTotal();

    const transaction = {
      id: generateUUID(),
      type: 'sales',
      date: new Date().toISOString(),
      customerId: selectedCustomer?.id || 'walk-in',
      customerName: selectedCustomer?.name || 'Walk-in Customer',
      userId: 'current-user',
      userName: 'Cashier',
      items: cart,
      subtotal,
      tax,
      discount: 0,
      total,
      paymentMethod,
      notes: '',
      status: 'completed'
    };

    StorageService.addTransaction(transaction);

    // Update stock
    cart.forEach(item => {
      StorageService.updateProductStock(item.productId, -item.quantity);
    });

    alert('Transaksi berhasil!');
    setCart([]);
    setSelectedCustomer(null);
    setProducts(StorageService.getProducts());
  };

  const { subtotal, tax, total } = calculateTotal();
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="pos-container">
      <div className="pos-main">
        <div className="pos-products">
          <h2>Produk</h2>
          <div className="search-bar">
            <Search size={20} />
            <input
              type="text"
              placeholder="Cari produk..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="products-grid">
            {filtered.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-header">
                  <h3>{product.name}</h3>
                  <span className="stock">{product.stock}</span>
                </div>
                <p className="product-price">{formatIDR(product.retailPrice)}</p>
                <button
                  className="btn-add"
                  onClick={() => addToCart(product)}
                  disabled={product.stock === 0}
                >
                  <Plus size={18} /> Tambah
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="pos-sidebar">
          <div className="sidebar-section">
            <h3>Pelanggan</h3>
            <select
              className="input-field"
              value={selectedCustomer?.id || ''}
              onChange={(e) => {
                const id = e.target.value;
                setSelectedCustomer(id ? customers.find(c => c.id === id) : null);
              }}
            >
              <option value="">Walk-in Customer</option>
              {customers.map(customer => (
                <option key={customer.id} value={customer.id}>
                  {customer.name}
                </option>
              ))}
            </select>
          </div>

          <div className="sidebar-section">
            <h3>Keranjang</h3>
            <div className="cart-items">
              {cart.length === 0 ? (
                <p className="empty-cart">Kosong</p>
              ) : (
                cart.map(item => (
                  <div key={item.productId} className="cart-item">
                    <div>
                      <p className="item-name">{item.name}</p>
                      <p className="item-qty">{item.quantity} x {formatIDR(item.price)}</p>
                    </div>
                    <div className="item-actions">
                      <p className="item-total">{formatIDR(item.subtotal)}</p>
                      <button
                        className="btn-remove"
                        onClick={() => removeFromCart(item.productId)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="sidebar-section summary">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatIDR(subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Pajak (10%)</span>
              <span>{formatIDR(tax)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>{formatIDR(total)}</span>
            </div>
          </div>

          <div className="sidebar-section">
            <h3>Metode Pembayaran</h3>
            <select
              className="input-field"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <option value="cash">Tunai</option>
              <option value="credit_card">Kartu Kredit</option>
              <option value="transfer">Transfer</option>
            </select>
          </div>

          <button
            className="btn-checkout"
            onClick={handleCheckout}
            disabled={cart.length === 0}
          >
            <ShoppingCart size={20} /> Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default POS;
