import React, { useEffect, useState } from 'react';
import { StorageService } from '../services/storage';
import { formatIDR, formatDate } from '../utils';
import '../styles/finance.css';

const Finance = () => {
  const [transactions, setTransactions] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

  useEffect(() => {
    setTransactions(StorageService.getTransactions());
  }, []);

  const monthTransactions = transactions.filter(t => {
    const date = new Date(t.date);
    return date.getMonth() === selectedMonth;
  });

  const totalRevenue = monthTransactions.reduce((sum, t) => sum + t.total, 0);
  const totalTax = monthTransactions.reduce((sum, t) => sum + t.tax, 0);

  const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Laporan Keuangan</h1>
      </div>

      <div className="finance-container">
        <div className="month-selector">
          <label>Pilih Bulan: </label>
          <select value={selectedMonth} onChange={(e) => setSelectedMonth(parseInt(e.target.value))}>
            {months.map((month, idx) => (
              <option key={idx} value={idx}>{month}</option>
            ))}
          </select>
        </div>

        <div className="finance-summary">
          <div className="summary-item">
            <label>Total Penjualan</label>
            <p className="value">{formatIDR(totalRevenue)}</p>
          </div>
          <div className="summary-item">
            <label>Pajak</label>
            <p className="value tax">{formatIDR(totalTax)}</p>
          </div>
          <div className="summary-item">
            <label>Transaksi</label>
            <p className="value count">{monthTransactions.length}</p>
          </div>
        </div>

        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Pelanggan</th>
                <th>Tipe</th>
                <th>Subtotal</th>
                <th>Pajak</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {monthTransactions.map(trans => (
                <tr key={trans.id}>
                  <td>{formatDate(trans.date)}</td>
                  <td>{trans.customerName}</td>
                  <td>{trans.type}</td>
                  <td>{formatIDR(trans.subtotal)}</td>
                  <td>{formatIDR(trans.tax)}</td>
                  <td className="amount">{formatIDR(trans.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Finance;
