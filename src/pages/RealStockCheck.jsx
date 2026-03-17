import { StorageService } from '../services/storage';

const RealStockCheck = () => {
  const products = StorageService.getProducts();
  const lowStock = products.filter(p => p.stock < p.minStock);

  return (
    <div className="page-container">
      <h1>Cek Stok Real</h1>
      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '20px',
        marginTop: '20px',
        border: '1px solid #e2e8f0',
        overflowX: 'auto'
      }}>
        <h2 style={{ color: '#ef4444', marginTop: 0 }}>Produk Stok Rendah ({lowStock.length})</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ background: '#fef3c7' }}>
            <tr>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #fcd34d' }}>Produk</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #fcd34d' }}>Stok Saat Ini</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #fcd34d' }}>Min Stok</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #fcd34d' }}>Kekurangan</th>
            </tr>
          </thead>
          <tbody>
            {lowStock.map(product => (
              <tr key={product.id} style={{ borderBottom: '1px solid #e2e8f0', background: '#fef3c7' }}>
                <td style={{ padding: '12px' }}>{product.name}</td>
                <td style={{ padding: '12px', fontWeight: 600 }}>{product.stock}</td>
                <td style={{ padding: '12px' }}>{product.minStock}</td>
                <td style={{ padding: '12px', color: '#ef4444', fontWeight: 600 }}>
                  {product.minStock - product.stock}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RealStockCheck;
