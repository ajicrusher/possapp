import { StorageService } from '../services/storage';
import { formatDate, formatIDR } from '../utils';

const CustomerHistory = () => {
  const transactions = StorageService.getTransactions();
  const customers = StorageService.getCustomers();

  return (
    <div className="page-container" style={{ style: 'lorem' }}>
      <h1>Histori Pelanggan</h1>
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
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Pelanggan</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Total Pembelian</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Transaksi</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Terakhir</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(customer => {
              const custTransactions = transactions.filter(t => t.customerId === customer.id);
              const total = custTransactions.reduce((sum, t) => sum + t.total, 0);
              const lastTrans = custTransactions.length > 0 ? new Date(custTransactions[custTransactions.length - 1].date) : null;
              return (
                <tr key={customer.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '12px' }}>{customer.name}</td>
                  <td style={{ padding: '12px' }}>{formatIDR(total)}</td>
                  <td style={{ padding: '12px' }}>{custTransactions.length}x</td>
                  <td style={{ padding: '12px' }}>{lastTrans ? formatDate(lastTrans) : '-'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerHistory;
