# POS System - Point of Sale Application

Aplikasi POS (Point of Sale) yang dibangun dengan **React.js** menggunakan **localStorage** untuk penyimpanan data lokal (tanpa database eksternal).

## 🎯 Fitur Utama

- **Dashboard** - Ringkasan penjualan dan metrik bisnis
- **Sistem POS** - Interface penjualan real-time dengan shopping cart
- **Manajemen Produk** - CRUD operasi untuk produk dengan tracking stok
- **Manajemen Pelanggan & Supplier** - Database pelanggan dan supplier
- **Laporan Keuangan** - Analisis penjualan per bulan
- **Histori Transaksi** - Track semua transaksi pelanggan dan supplier
- **Cek Stok Real** - Monitor produk dengan stok rendah
- **Multi-role User** - Admin, Manager, dan Cashier dengan permission berbeda

## 📋 Persyaratan

- Node.js 14+ 
- npm atau yarn
- Browser modern (Chrome, Firefox, Safari, Edge)

## 🚀 Instalasi & Menjalankan

### 1. Clone atau buka project
```bash
cd posapp
```

### 2. Install dependencies
```bash
npm install
```

### 3. Jalankan aplikasi
```bash
npm start
```

Aplikasi akan terbuka di `http://localhost:3000`

## 🔐 Demo Account

Aplikasi dilengkapi dengan 3 akun demo:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@posapp.com | admin123 |
| Manager | manager@posapp.com | manager123 |
| Cashier | cashier@posapp.com | cashier123 |

## 📁 Struktur Project

```
src/
├── pages/           # Komponen halaman
├── components/      # Komponen reusable
├── services/        # Logika bisnis (StorageService, mockData)
├── styles/          # CSS files
├── types/           # Constants dan type definitions
├── utils/           # Helper functions
├── hooks/           # Custom React hooks
├── App.js           # Root component
└── index.js         # Entry point
```

## 💾 Penyimpanan Data

Data disimpan di **localStorage browser**:
- `pos_users` - Data pengguna
- `pos_products` - Data produk
- `pos_customers` - Data pelanggan
- `pos_suppliers` - Data supplier
- `pos_transactions` - Riwayat transaksi
- `pos_current_user` - User yang sedang login

### Reset Data Ke Mock Data
```javascript
import { StorageService } from './services/storage';
StorageService.resetToMockData();
```

## 🛠️ Teknologi yang Digunakan

- **React 19.2.4** - UI Framework
- **Lucide React** - Icon library
- **CSS3** - Styling (tidak menggunakan framework CSS)
- **localStorage API** - Data persistence

## 📱 Responsive Design

Aplikasi fully responsive untuk:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🎨 Customization

### Mengubah Warna Utama
Edit file `src/styles/layout.css`:
```css
:root {
  --primary-color: #4f46e5; /* Ubah warna ini */
  --secondary-color: #06b6d4;
  ...
}
```

### Menambah Menu Baru
1. Buat file page di `src/pages/`
2. Import dan tambahkan ke `src/App.js`
3. Tambahkan menu item ke array `menuItems` di `Layout.jsx`

## 📊 Contoh Integrasi Database

Untuk production, ganti `StorageService` dengan API calls:

```javascript
// Sebelum
const products = StorageService.getProducts();

// Sesudah
const products = await fetch('/api/products').then(r => r.json());
```

## 🐛 Troubleshooting

### Data tidak tersimpan
- Pastikan localStorage tidak disabled di browser
- Check browser console untuk errors
- Clear browser cache dan reload

### Styling tidak tampak
- Hard refresh: `Ctrl+Shift+R` (Windows) atau `Cmd+Shift+R` (Mac)
- Check network tab untuk CSS files

### Import errors
- Pastikan semua files ada di folder yang sesuai
- Check import paths (case-sensitive di Linux/Mac)

## 📝 Notes untuk Production

Sebelum deploy ke production:

1. **Setup Database** - Ganti localStorage dengan database real (PostgreSQL, MongoDB, dll)
2. **Authentication** - Implement JWT atau session-based auth
3. **Environment Variables** - Setup .env untuk API endpoints
4. **Security** - Validate input, sanitize output, implement CSRF protection
5. **Testing** - Add unit tests dan integration tests
6. **Performance** - Optimize bundle size, implement lazy loading
7. **Error Handling** - Better error messages dan logging

## 📞 Support

Untuk pertanyaan atau bug reports, silakan buat issue di repository.

## 📄 License

Open source - bebas untuk digunakan dan dimodifikasi.

---

**Version:** 1.0.0  
**Last Updated:** February 2026  
**Status:** Development/Demo
