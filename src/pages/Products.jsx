import React, { useEffect, useState } from 'react';
import { StorageService } from '../services/storage';
import { formatIDR, generateUUID } from '../utils';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import '../styles/pages.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '', sku: '', category: '', costPrice: 0, retailPrice: 0,
    wholesalePrice: 0, distributorPrice: 0, stock: 0, minStock: 0, maxStock: 0
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    setProducts(StorageService.getProducts());
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name.includes('Price') || name.includes('stock') ? parseInt(value) || 0 : value
    }));
  };

  const handleSave = () => {
    if (!formData.name || !formData.sku) {
      alert('Nama dan SKU harus diisi');
      return;
    }

    if (editingId) {
      StorageService.updateProduct(editingId, formData);
    } else {
      StorageService.addProduct({
        id: generateUUID(),
        ...formData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }

    loadProducts();
    resetForm();
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setFormData(product);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Hapus produk ini?')) {
      StorageService.deleteProduct(id);
      loadProducts();
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      name: '', sku: '', category: '', costPrice: 0, retailPrice: 0,
      wholesalePrice: 0, distributorPrice: 0, stock: 0, minStock: 0, maxStock: 0
    });
    setIsModalOpen(false);
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Produk</h1>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} /> Tambah Produk
        </button>
      </div>

      <div className="search-bar">
        <Search size={20} />
        <input
          type="text"
          placeholder="Cari produk..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Nama</th>
              <th>SKU</th>
              <th>Kategori</th>
              <th>Harga Jual</th>
              <th>Stok</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(product => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.sku}</td>
                <td>{product.category}</td>
                <td>{formatIDR(product.retailPrice)}</td>
                <td>
                  <span className={`stock-badge ${product.stock < product.minStock ? 'low' : 'ok'}`}>
                    {product.stock}
                  </span>
                </td>
                <td>
                  <button className="btn-icon" onClick={() => handleEdit(product)}>
                    <Edit2 size={18} />
                  </button>
                  <button className="btn-icon danger" onClick={() => handleDelete(product.id)}>
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={() => !editingId && resetForm()}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingId ? 'Edit Produk' : 'Tambah Produk'}</h2>
              <button className="close-btn" onClick={resetForm}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Nama Produk</label>
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>SKU</label>
                  <input type="text" name="sku" value={formData.sku} onChange={handleInputChange} />
                </div>
                <div className="form-group">
                  <label>Kategori</label>
                  <input type="text" name="category" value={formData.category} onChange={handleInputChange} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Harga Pokok</label>
                  <input type="number" name="costPrice" value={formData.costPrice} onChange={handleInputChange} />
                </div>
                <div className="form-group">
                  <label>Harga Retail</label>
                  <input type="number" name="retailPrice" value={formData.retailPrice} onChange={handleInputChange} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Stok</label>
                  <input type="number" name="stock" value={formData.stock} onChange={handleInputChange} />
                </div>
                <div className="form-group">
                  <label>Min Stok</label>
                  <input type="number" name="minStock" value={formData.minStock} onChange={handleInputChange} />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={resetForm}>Batal</button>
              <button className="btn btn-primary" onClick={handleSave}>Simpan</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
