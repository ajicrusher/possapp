import React, { useEffect, useState } from 'react';
import { StorageService } from '../services/storage';
import { formatIDR, formatDate } from '../utils';
import { TrendingUp, Users, Package, ShoppingCart } from 'lucide-react';
import '../styles/dashboard.css';

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    const trans = StorageService.getTransactions();
    const prods = StorageService.getProducts();
    const custs = StorageService.getCustomers();

    setTransactions(trans);
    setProducts(prods);
    setCustomers(custs);
  }, []);

  // Calculate metrics
  const totalSales = transactions.reduce((sum, t) => sum + t.total, 0);
  const totalTransactions = transactions.length;
  const lowStockProducts = products.filter(p => p.stock < p.minStock).length;
  const totalProducts = products.length;

  const recentTransactions = transactions.slice(-5).reverse();

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Dashboard</h1>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon sales">
            <ShoppingCart size={24} />
          </div>
          <div className="metric-content">
            <div className="metric-label">Total Penjualan</div>
            <div className="metric-value">{formatIDR(totalSales)}</div>
            <div className="metric-subtitle">{totalTransactions} transaksi</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon products">
            <Package size={24} />
          </div>
          <div className="metric-content">
            <div className="metric-label">Total Produk</div>
            <div className="metric-value">{totalProducts}</div>
            <div className="metric-subtitle">{lowStockProducts} stok rendah</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon customers">
            <Users size={24} />
          </div>
          <div className="metric-content">
            <div className="metric-label">Total Pelanggan</div>
            <div className="metric-value">{customers.length}</div>
            <div className="metric-subtitle">Aktif hari ini</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon trend">
            <TrendingUp size={24} />
          </div>
          <div className="metric-content">
            <div className="metric-label">Rata-rata Transaksi</div>
            <div className="metric-value">
              {totalTransactions > 0 ? formatIDR(totalSales / totalTransactions) : 'Rp 0'}
            </div>
            <div className="metric-subtitle">Per transaksi</div>
          </div>
        </div>
      </div>

      <div className="content-grid">
        <div className="section">
          <h2 className="section-title">Transaksi Terbaru</h2>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Pelanggan</th>
                  <th>Items</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.length > 0 ? (
                  recentTransactions.map(trans => (
                    <tr key={trans.id}>
                      <td>{formatDate(trans.date)}</td>
                      <td>{trans.customerName}</td>
                      <td>{trans.items.length} items</td>
                      <td className="amounts">{formatIDR(trans.total)}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="empty-row">Tidak ada transaksi</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="section">
          <h2 className="section-title">Produk Stok Rendah</h2>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Produk</th>
                  <th>Stok</th>
                  <th>Min</th>
                </tr>
              </thead>
              <tbody>
                {products.filter(p => p.stock < p.minStock).length > 0 ? (
                  products
                    .filter(p => p.stock < p.minStock)
                    .slice(0, 5)
                    .map(prod => (
                      <tr key={prod.id} className="low-stock">
                        <td>{prod.name}</td>
                        <td>{prod.stock}</td>
                        <td>{prod.minStock}</td>
                      </tr>
                    ))
                ) : (
                  <tr>
                    <td colSpan="3" className="empty-row">Semua stok terpenuhi</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
