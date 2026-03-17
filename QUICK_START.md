# 🚀 Quick Start Guide - POS System

## Memulai dalam 2 Menit

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Jalankan Development Server
```bash
npm start
```

Server akan berjalan di `http://localhost:3000`

### Step 3: Login
Gunakan salah satu akun demo:
- **Email:** `admin@posapp.com` | **Password:** `admin123`
- **Email:** `manager@posapp.com` | **Password:** `manager123`
- **Email:** `cashier1@posapp.com` | **Password:** `cashier123`
- **Email:** `cashier2@posapp.com` | **Password:** `cashier123`
- **Email:** `cashier3@posapp.com` | **Password:** `cashier123`

## 📖 Panduan Penggunaan Fitur

### 1. Dashboard
- Lihat ringkasan penjualan hari ini
- Monitor stok produk rendah
- Lihat transaksi terbaru

### 2. Membuat Transaksi POS
1. Klik menu **POS**
2. Pilih pelanggan (atau walk-in customer)
3. Search dan klik produk untuk tambah ke keranjang
4. Atur jumlah item
5. Pilih metode pembayaran
6. Klik **Checkout**

### 3. Manajemen Produk
1. Klik menu **Produk**
2. Klik tombol **Tambah Produk** untuk menambah item baru
3. Isi detail produk:
   - Nama & SKU
   - Harga pokok dan jual
   - Stok dan minimal stok
4. Klik **Simpan**

### 4. Manajemen Pelanggan/Supplier
1. Klik menu **Orang**
2. Pilih tab Pelanggan atau Supplier
3. Klik **Tambah** untuk data baru
4. Edit atau hapus data existing

### 5. Laporan Keuangan
1. Klik menu **Keuangan**
2. Pilih bulan yang ingin dilihat
3. Lihat ringkasan penjualan:
   - Total penjualan
   - Total pajak
   - Jumlah transaksi

### 6. Laporan & History
- **Item Terjual** - Daftar semua item yang terjual
- **History Pelanggan** - Total pembelian per pelanggan
- **History Supplier** - Data supplier terdaftar
- **Cek Stok Real** - Produk dengan stok rendah

## 🎨 Interface Overview

```
┌─────────────────────────────────────┐
│    TOP HEADER (User & Page Title)   │
├──────────────┬──────────────────────┤
│              │                      │
│   SIDEBAR    │   CONTENT AREA       │
│   (Menu)     │   (Main Content)     │
│              │                      │
├──────────────┼──────────────────────┤
│         FOOTER (Auto)               │
└─────────────────────────────────────┘
```

## 💡 Tips & Tricks

### Sidebar Toggle
Klik icon chevron di sidebar untuk collapse/expand

### Search/Filter
Gunakan search bar untuk filter produk, pelanggan, atau transaksi

### Responsive Mobile
Aplikasi otomatis responsive di mobile - hamburger menu akan muncul

### Data Persistence
Semua data otomatis tersimpan di browser localStorage

## ⚙️ Development Command

```bash
# Start development server
npm start

# Build untuk production
npm build

# Jalankan tests
npm test

# Eject configuration (jangan lakukan ini!)
npm eject
```

## 🔄 Reset Data

### Clear Local Storage (Di Browser Console)
```javascript
localStorage.clear();
location.reload();
```

### Reset ke Mock Data
Di app akan otomatis load mock data jika localStorage kosong

## 📝 Common Tasks

### Menambah User Baru
Buka Browser DevTools, buka Console, jalankan:
```javascript
import { StorageService } from './services/storage';
StorageService.addUser({
  id: 'user_4',
  name: 'New User',
  email: 'newuser@posapp.com',
  password: 'password123',
  role: 'cashier',
  createdAt: new Date().toISOString()
});
```

### Export Data ke CSV
Users, products, transactions bisa di-export langsung dari UI (fitur tersedia di beberapa pages)

## 🐛 Jika Ada Error

1. **Check Console** - Buka DevTools (F12) untuk lihat error messages
2. **Clear Cache** - Ctrl+Shift+Delete di Chrome/Firefox
3. **Refresh Page** - Ctrl+Shift+R (hard refresh)
4. **Clear LocalStorage** - Lihat section diatas

## 📚 File Penting

- `src/App.js` - Main component & routing
- `src/services/storage.js` - Semua data operations
- `src/services/mockData.js` - Sample data
- `src/styles/` - Styling files

## 🎯 Next Steps

1. ✅ Jelajahi semua menu
2. ✅ Buat transaksi test
3. ✅ Lihat laporan
4. ✅ Tambah produk baru
5. ✅ Customize sesuai kebutuhan

---

**Happy Selling! 🎉**
