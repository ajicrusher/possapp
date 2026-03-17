const About = () => {
  return (
    <div className="page-container">
      <div className="about-container">
        <h1>Tentang Aplikasi</h1>
        <div className="about-content">
          <div className="about-card">
            <h2>POS System</h2>
            <p>Sistem Penjualan Point of Sale (POS) yang mudah digunakan dan dirancang untuk bisnis retail modern.</p>
          </div>
          <div className="about-features">
            <h3>Fitur Utama:</h3>
            <ul>
              <li>Manajemen Produk dan Stok</li>
              <li>Sistem Penjualan Real-time</li>
              <li>Kelola Pelanggan dan Supplier</li>
              <li>Laporan Keuangan</li>
              <li>Histori Transaksi</li>
              <li>Manajemen Pengguna Multi-role</li>
            </ul>
          </div>
          <div className="about-info">
            <p><strong>Versi:</strong> 1.0.0</p>
            <p><strong>Teknologi:</strong> React.js dengan localStorage</p>
            <p><strong>Status:</strong> Demo/Development</p>
          </div>
        </div>
      </div>
      <style>{`
        .about-container {
          max-width: 600px;
        }
        .about-content {
          background: white;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        .about-card {
          margin-bottom: 30px;
          text-align: center;
        }
        .about-card h2 {
          color: #4f46e5;
          font-size: 28px;
          margin: 0 0 10px 0;
        }
        .about-features, .about-info {
          margin: 20px 0;
        }
        .about-features h3 {
          color: #1e293b;
          font-size: 16px;
          margin-bottom: 15px;
        }
        .about-features ul {
          list-style: none;
          padding: 0;
        }
        .about-features li {
          padding: 8px 0;
          color: #64748b;
          border-bottom: 1px solid #e2e8f0;
        }
        .about-features li:before {
          content: "✓ ";
          color: #10b981;
          font-weight: bold;
          margin-right: 8px;
        }
      `}</style>
    </div>
  );
};

export default About;
