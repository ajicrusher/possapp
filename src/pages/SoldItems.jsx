import { StorageService } from '../services/storage';
import { formatDate, formatIDR } from '../utils';

const SoldItems = () => {
  const transactions = StorageService.getTransactions();
  const allItems = [];

  transactions.forEach(trans => {
    trans.items.forEach(item => {
      allItems.push({
        ...item,
        date: trans.date,
        customerName: trans.customerName
      });
    });
  });

  return (
    <div className="page-container">
      <h1>Item Terjual</h1>
      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '20px',
        marginTop: '20px',
        border: '1px solid #e2e8f0',
        overflowX: 'auto'
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ background: '#f8fafc' }}>
            <tr>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Tanggal</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Produk</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Qty</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Harga</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Total</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Pelanggan</th>
            </tr>
          </thead>
          <tbody>
            {allItems.map((item, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid #e2e8f0' }}>
                <td style={{ padding: '12px' }}>{formatDate(item.date)}</td>
                <td style={{ padding: '12px' }}>{item.name}</td>
                <td style={{ padding: '12px' }}>{item.quantity}</td>
                <td style={{ padding: '12px' }}>{formatIDR(item.price)}</td>
                <td style={{ padding: '12px', fontWeight: 600, color: '#4f46e5' }}>{formatIDR(item.subtotal)}</td>
                <td style={{ padding: '12px' }}>{item.customerName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SoldItems;
