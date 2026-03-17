import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { LayoutDashboard, ShoppingCart, Package, Wallet, Settings, LogOut, Users, Menu, ChevronLeft, ShoppingBag, UserCheck, Truck, ArrowRightLeft, Undo2, ClipboardCheck, X, Info } from 'lucide-react';
import { UserRole } from '../types/index';
import '../styles/layout.css';

const NavItem = React.memo(({ item, isActive, isSidebarOpen, onNavigate }) => {
  const Icon = item.icon;
  return (
    <button
      onClick={() => onNavigate(item.id)}
      className={`nav-item ${isActive ? 'active' : ''} ${!isSidebarOpen ? 'icon-only' : ''}`}
      title={!isSidebarOpen ? item.label : ''}
    >
      <Icon size={20} className="nav-icon" />
      {isSidebarOpen && <span className="nav-label">{item.label}</span>}
    </button>
  );
});

NavItem.displayName = 'NavItem';

const Layout = ({ children, activePage, onNavigate, userRole, onLogout, currentUser }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    const saved = localStorage.getItem('pos_sidebar_open');
    return saved !== null ? saved === 'true' : true;
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('pos_sidebar_open', isSidebarOpen);
  }, [isSidebarOpen]);

  // Menu items yang akan ditampilkan berdasarkan role
  const menuItems = useMemo(() => {
    const allItems = [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.CASHIER] },
      { id: 'pos', label: 'POS', icon: ShoppingCart, roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.CASHIER] },
      { id: 'products', label: 'Produk', icon: Package, roles: [UserRole.ADMIN, UserRole.MANAGER] },
      { id: 'people', label: 'Orang', icon: Users, roles: [UserRole.ADMIN, UserRole.MANAGER] },
      { id: 'sold-items', label: 'Item Terjual', icon: ShoppingBag, roles: [UserRole.ADMIN, UserRole.MANAGER] },
      { id: 'customer-history', label: 'History Pelanggan', icon: UserCheck, roles: [UserRole.ADMIN, UserRole.MANAGER] },
      { id: 'supplier-history', label: 'History Supplier', icon: Truck, roles: [UserRole.ADMIN, UserRole.MANAGER] },
      { id: 'transfer-history', label: 'History Transfer', icon: ArrowRightLeft, roles: [UserRole.ADMIN, UserRole.MANAGER] },
      { id: 'return-history', label: 'History Return', icon: Undo2, roles: [UserRole.ADMIN, UserRole.MANAGER] },
      { id: 'real-stock-check', label: 'Cek Stok Real', icon: ClipboardCheck, roles: [UserRole.ADMIN, UserRole.MANAGER] },
      { id: 'finance', label: 'Keuangan', icon: Wallet, roles: [UserRole.ADMIN, UserRole.MANAGER] },
      { id: 'setting', label: 'Pengaturan', icon: Settings, roles: [UserRole.ADMIN] },
      { id: 'about', label: 'Tentang', icon: Info, roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.CASHIER] }
    ];

    return allItems.filter(item => item.roles.includes(userRole));
  }, [userRole]);

  const handleLogout = useCallback(() => {
    if (window.confirm('Anda yakin ingin keluar?')) {
      onLogout();
    }
  }, [onLogout]);

  return (
    <div className="layout-container">
      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <button
            className="toggle-btn"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            title={isSidebarOpen ? 'Tutup sidebar' : 'Buka sidebar'}
          >
            {isSidebarOpen ? <ChevronLeft size={20} /> : <ChevronLeft size={20} style={{ transform: 'scaleX(-1)' }} />}
          </button>
          {isSidebarOpen && <h1 className="logo">POS</h1>}
        </div>

        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <NavItem
              key={item.id}
              item={item}
              isActive={activePage === item.id}
              isSidebarOpen={isSidebarOpen}
              onNavigate={onNavigate}
            />
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            className="logout-btn"
            onClick={handleLogout}
            title="Keluar"
          >
            <LogOut size={20} />
            {isSidebarOpen && <span>Keluar</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-container">
        {/* Header */}
        <header className="top-header">
          <div className="header-left">
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              title="Toggle menu"
            >
              <Menu size={24} />
            </button>
          </div>

          <div className="header-center">
            <h2 className="page-title">
              {menuItems.find(item => item.id === activePage)?.label || 'Page'}
            </h2>
          </div>

          <div className="header-right">
            <div className="user-info">
              <div className="user-avatar">
                {currentUser?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="user-details">
                <div className="user-name">{currentUser?.name}</div>
                <div className="user-role">{currentUser?.role}</div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="content-area">
          {children}
        </main>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="mobile-menu-overlay"
          onClick={() => setMobileMenuOpen(false)}
        >
          <nav className="mobile-menu">
            <button
              className="close-btn"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={24} />
            </button>
            {menuItems.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  className={`mobile-menu-item ${activePage === item.id ? 'active' : ''}`}
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </div>
  );
};

export default Layout;
