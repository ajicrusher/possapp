import React, { useState } from 'react';
import { StorageService } from '../services/storage';
import '../styles/login.css';
import { Lock, Mail, AlertCircle } from 'lucide-react';

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('admin@posapp.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = StorageService.authenticateUser(email, password);
      if (user) {
        onLogin(user);
      } else {
        setError('Email atau password salah');
      }
    } catch (err) {
      setError('Terjadi kesalahan saat login');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1 className="login-title">POS System</h1>
          <p className="login-subtitle">Sistem Penjualan Point of Sale</p>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <div className="input-group">
              <Mail size={18} className="input-icon" />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Masukkan email"
                required
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-group">
              <Lock size={18} className="input-icon" />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                required
                disabled={loading}
              />
            </div>
          </div>

          {error && (
            <div className="error-message">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Login'}
          </button>
        </form>

        <div className="login-demo">
          <p className="demo-title">Demo Account:</p>
          <div className="demo-item">
            <span className="demo-label">Admin:</span>
            <span className="demo-value">admin@posapp.com / admin123</span>
          </div>
          <div className="demo-item">
            <span className="demo-label">Manager:</span>
            <span className="demo-value">manager@posapp.com / manager123</span>
          </div>
          <div className="demo-item">
            <span className="demo-label">Cashier 1:</span>
            <span className="demo-value">cashier1@posapp.com / cashier123</span>
          </div>
          <div className="demo-item">
            <span className="demo-label">Cashier 2:</span>
            <span className="demo-value">cashier2@posapp.com / cashier123</span>
          </div>
          <div className="demo-item">
            <span className="demo-label">Cashier 3:</span>
            <span className="demo-value">cashier3@posapp.com / cashier123</span>
          </div>
        </div>
      </div>
    </div>
  );
}
