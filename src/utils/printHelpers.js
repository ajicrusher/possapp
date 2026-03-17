import { formatIDR, formatDateTime } from './index';

export const generatePrintReceipt = (transaction, product, customer) => {
  const receiptHTML = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Struk Penjualan</title>
      <style>
        body { font-family: monospace; width: 400px; margin: 0; padding: 10px; }
        .header { text-align: center; margin-bottom: 20px; }
        .header h1 { margin: 0; font-size: 20px; }
        .divider { border-bottom: 1px dashed #000; margin: 10px 0; }
        .items { margin: 10px 0; }
        .item-row { display: flex; justify-content: space-between; margin: 5px 0; }
        .summary { margin-top: 15px; }
        .total-row { font-weight: bold; font-size: 16px; }
        .footer { text-align: center; margin-top: 20px; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>POS RECEIPT</h1>
        <p>Struk Penjualan</p>
      </div>
      
      <div class="divider"></div>
      
      <div>
        <p><strong>No. Transaksi:</strong> ${transaction?.id}</p>
        <p><strong>Tanggal:</strong> ${formatDateTime(transaction?.transactionDate)}</p>
        <p><strong>Customer:</strong> ${customer?.name || 'Umum'}</p>
      </div>
      
      <div class="divider"></div>
      
      <div class="items">
        ${transaction?.items?.map(item => `
          <div class="item-row">
            <span>${product?.name} x${item.quantity}</span>
            <span>${formatIDR(item.price * item.quantity)}</span>
          </div>
        `).join('') || ''}
      </div>
      
      <div class="divider"></div>
      
      <div class="summary">
        <div class="item-row">
          <strong>Subtotal:</strong>
          <strong>${formatIDR(transaction?.subtotal)}</strong>
        </div>
        <div class="item-row">
          <strong>Pajak (10%):</strong>
          <strong>${formatIDR(transaction?.tax)}</strong>
        </div>
        <div class="item-row total-row">
          <strong>TOTAL:</strong>
          <strong>${formatIDR(transaction?.total)}</strong>
        </div>
        <div class="item-row">
          <strong>Metode:</strong>
          <strong>${transaction?.paymentMethod}</strong>
        </div>
      </div>
      
      <div class="divider"></div>
      
      <div class="footer">
        <p>Terima kasih atas pembelian Anda!</p>
        <p>Thank you for your purchase!</p>
      </div>
    </body>
    </html>
  `;
  
  return receiptHTML;
};

export const generatePrintDashboard = (metrics, transactions, products) => {
  const dashboardHTML = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Dashboard Report</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        h1 { text-align: center; color: #333; }
        .metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin: 20px 0; }
        .metric-card { border: 1px solid #ddd; padding: 15px; border-radius: 5px; text-align: center; }
        .metric-card h3 { margin: 0; color: #666; }
        .metric-value { font-size: 28px; font-weight: bold; color: #4f46e5; margin: 10px 0; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th, td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }
        th { background-color: #f5f5f5; font-weight: bold; }
        tr:hover { background-color: #f9f9f9; }
        .print-date { text-align: right; color: #999; font-size: 12px; margin-bottom: 20px; }
      </style>
    </head>
    <body>
      <div class="print-date">Dicetak: ${new Date().toLocaleString('id-ID')}</div>
      <h1>Dashboard Report</h1>
      
      <div class="metrics">
        <div class="metric-card">
          <h3>Total Penjualan</h3>
          <div class="metric-value">${formatIDR(metrics?.totalSales)}</div>
        </div>
        <div class="metric-card">
          <h3>Jumlah Produk</h3>
          <div class="metric-value">${metrics?.productCount || 0}</div>
        </div>
        <div class="metric-card">
          <h3>Jumlah Customer</h3>
          <div class="metric-value">${metrics?.customerCount || 0}</div>
        </div>
        <div class="metric-card">
          <h3>Rata-rata Transaksi</h3>
          <div class="metric-value">${formatIDR(metrics?.avgTransaction)}</div>
        </div>
      </div>
      
      <h2>Transaksi Terbaru</h2>
      <table>
        <thead>
          <tr>
            <th>No.</th>
            <th>ID Transaksi</th>
            <th>Tanggal</th>
            <th>Customer</th>
            <th>Jumlah</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${transactions?.slice(0, 10).map((trans, idx) => `
            <tr>
              <td>${idx + 1}</td>
              <td>${trans.id}</td>
              <td>${formatDateTime(trans.transactionDate)}</td>
              <td>${trans.customerName || 'Umum'}</td>
              <td>${formatIDR(trans.total)}</td>
              <td>${trans.status}</td>
            </tr>
          `).join('') || ''}
        </tbody>
      </table>
      
      <h2>Status Inventori</h2>
      <table>
        <thead>
          <tr>
            <th>No.</th>
            <th>Nama Produk</th>
            <th>SKU</th>
            <th>Stok</th>
            <th>Min. Stok</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${products?.slice(0, 10).map((prod, idx) => `
            <tr>
              <td>${idx + 1}</td>
              <td>${prod.name}</td>
              <td>${prod.sku}</td>
              <td>${prod.stock}</td>
              <td>${prod.minStock}</td>
              <td>${prod.stock < prod.minStock ? 'RENDAH' : 'OK'}</td>
            </tr>
          `).join('') || ''}
        </tbody>
      </table>
    </body>
    </html>
  `;
  
  return dashboardHTML;
};

export const openPrint = (content) => {
  const printWindow = window.open('', '', 'width=800,height=600');
  printWindow.document.write(content);
  printWindow.document.close();
  printWindow.print();
};

export const printElementById = (elementId) => {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element with id "${elementId}" not found`);
    return;
  }
  
  const printWindow = window.open('', '', 'width=800,height=600');
  printWindow.document.write(element.innerHTML);
  printWindow.document.close();
  printWindow.print();
};
