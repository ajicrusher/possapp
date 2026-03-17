import React, { useState, useEffect } from 'react';
import './App.css';
import Layout from './components/Layout';
import { StorageService } from './services/storage';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import People from './pages/People';
import POS from './pages/POS';
import Finance from './pages/Finance';
import About from './pages/About';
import Setting from './pages/Setting';
import CustomerHistory from './pages/CustomerHistory';
import SupplierHistory from './pages/SupplierHistory';
import TransferHistory from './pages/TransferHistory';
import SoldItems from './pages/SoldItems';
import RealStockCheck from './pages/RealStockCheck';
import ReaturnHistory from './pages/ReaturnHistory';
import LoginPage from './pages/LoginPage';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activePage, setActivePage] = useState('dashboard');
  const [loading, setLoading] = useState(true);

  // Initialize StorageService and check for logged-in user
  useEffect(() => {
    StorageService.initializeData();
    const user = StorageService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
    setLoading(false);
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
    setActivePage('dashboard');
  };

  const handleLogout = () => {
    StorageService.logout();
    setCurrentUser(null);
    setActivePage('dashboard');
  };

  const handleNavigate = (page) => {
    setActivePage(page);
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard />;
      case 'pos':
        return <POS />;
      case 'products':
        return <Products />;
      case 'people':
        return <People />;
      case 'finance':
        return <Finance />;
      case 'customer-history':
        return <CustomerHistory />;
      case 'supplier-history':
        return <SupplierHistory />;
      case 'transfer-history':
        return <TransferHistory />;
      case 'sold-items':
        return <SoldItems />;
      case 'real-stock-check':
        return <RealStockCheck />;
      case 'return-history':
        return <ReaturnHistory />;
      case 'setting':
        return <Setting />;
      case 'about':
        return <About />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout
      children={renderPage()}
      activePage={activePage}
      onNavigate={handleNavigate}
      userRole={currentUser.role}
      onLogout={handleLogout}
      currentUser={currentUser}
    />
  );
}

export default App;
