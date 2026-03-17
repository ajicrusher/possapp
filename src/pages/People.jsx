import React, { useEffect, useState } from 'react';
import { StorageService } from '../services/storage';
import { formatIDR, generateUUID } from '../utils';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import '../styles/pages.css';

const People = () => {
  const [customers, setCustomers] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [activeTab, setActiveTab] = useState('customers');
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '', phone: '', address: '', email: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setCustomers(StorageService.getCustomers());
    setSuppliers(StorageService.getSuppliers());
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (!formData.name || !formData.phone) {
      alert('Nama dan telepon harus diisi');
      return;
    }

    if (activeTab === 'customers') {
      if (editingId) {
        StorageService.updateCustomer(editingId, formData);
      } else {
        StorageService.addCustomer({
          id: generateUUID(),
          ...formData,
          defaultPriceType: 'retail',
          totalPurchase: 0,
          createdAt: new Date().toISOString()
        });
      }
    } else {
      if (editingId) {
        StorageService.updateSupplier(editingId, formData);
      } else {
        StorageService.addSupplier({
          id: generateUUID(),
          ...formData,
          createdAt: new Date().toISOString()
        });
      }
    }

    loadData();
    resetForm();
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData(item);
    setIsModalOpen(true);
  };

  const handleDelete = (id, type) => {
    if (window.confirm(`Hapus ${type}?`)) {
      if (type === 'customer') {
        StorageService.deleteCustomer(id);
      } else {
        StorageService.deleteSupplier(id);
      }
      loadData();
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({ name: '', phone: '', address: '', email: '' });
    setIsModalOpen(false);
  };

  const data = activeTab === 'customers' ? customers : suppliers;
  const filtered = data.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.phone.includes(search)
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Orang</h1>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} /> Tambah
        </button>
      </div>

      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === 'customers' ? 'active' : ''}`}
          onClick={() => { setActiveTab('customers'); setSearch(''); }}
        >
          Pelanggan ({customers.length})
        </button>
        <button
          className={`tab-btn ${activeTab === 'suppliers' ? 'active' : ''}`}
          onClick={() => { setActiveTab('suppliers'); setSearch(''); }}
        >
          Supplier ({suppliers.length})
        </button>
      </div>

      <div className="search-bar">
        <Search size={20} />
        <input
          type="text"
          placeholder="Cari..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Nama</th>
              <th>Telepon</th>
              <th>Email</th>
              <th>Alamat</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(item => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.phone}</td>
                <td>{item.email}</td>
                <td>{item.address}</td>
                <td>
                  <button className="btn-icon" onClick={() => handleEdit(item)}>
                    <Edit2 size={18} />
                  </button>
                  <button
                    className="btn-icon danger"
                    onClick={() => handleDelete(item.id, activeTab === 'customers' ? 'customer' : 'supplier')}
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={resetForm}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingId ? 'Edit' : 'Tambah'} {activeTab === 'customers' ? 'Pelanggan' : 'Supplier'}</h2>
              <button className="close-btn" onClick={resetForm}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Nama</label>
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} />
              </div>
              <div className="form-group">
                <label>Telepon</label>
                <input type="text" name="phone" value={formData.phone} onChange={handleInputChange} />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} />
              </div>
              <div className="form-group">
                <label>Alamat</label>
                <textarea name="address" rows="4" value={formData.address} onChange={handleInputChange}></textarea>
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

export default People;
