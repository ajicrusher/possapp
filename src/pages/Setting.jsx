const Setting = () => {
  return (
    <div className="page-container">
      <h1>Pengaturan</h1>
      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '30px',
        marginTop: '20px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
      }}>
        <h2 style={{ color: '#1e293b', marginTop: 0 }}>Pengaturan Aplikasi</h2>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: 600 }}>
            Nama Toko
          </label>
          <input type="text" defaultValue="POS Store" style={{
            width: '100%',
            padding: '10px',
            border: '1px solid #e2e8f0',
            borderRadius: '6px',
            boxSizing: 'border-box'
          }} />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: 600 }}>
            Email Toko
          </label>
          <input type="email" defaultValue="store@posapp.com" style={{
            width: '100%',
            padding: '10px',
            border: '1px solid #e2e8f0',
            borderRadius: '6px',
            boxSizing: 'border-box'
          }} />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: 600 }}>
            Pajak (%)
          </label>
          <input type="number" defaultValue="10" step="0.1" style={{
            width: '100%',
            padding: '10px',
            border: '1px solid #e2e8f0',
            borderRadius: '6px',
            boxSizing: 'border-box'
          }} />
        </div>
        <button style={{
          background: 'linear-gradient(135deg, #4f46e5, #4338ca)',
          color: 'white',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '8px',
          cursor: 'pointer',
          fontWeight: 600
        }}>
          Simpan Pengaturan
        </button>
      </div>
    </div>
  );
};

export default Setting;
