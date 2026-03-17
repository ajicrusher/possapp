import { mockCustomers, mockProducts, mockSuppliers, mockTransactions, mockUsers } from './mockData';

const STORAGE_KEYS = {
  USERS: 'pos_users',
  PRODUCTS: 'pos_products',
  CUSTOMERS: 'pos_customers',
  SUPPLIERS: 'pos_suppliers',
  TRANSACTIONS: 'pos_transactions',
  CURRENT_USER: 'pos_current_user',
  THEME: 'pos_theme'
};

class StorageServiceClass {
  constructor() {
    this.initialized = false;
  }

  initializeData() {
    if (this.initialized) return;
    
    try {
      // Initialize each entity if not exists
      if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(mockUsers));
      } else {
        // ensure roles for existing users are lowercase
        const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS));
        const normalized = users.map(u => u.role ? { ...u, role: u.role.toLowerCase() } : u);
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(normalized));
      }
      if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(mockProducts));
      }
      if (!localStorage.getItem(STORAGE_KEYS.CUSTOMERS)) {
        localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(mockCustomers));
      }
      if (!localStorage.getItem(STORAGE_KEYS.SUPPLIERS)) {
        localStorage.setItem(STORAGE_KEYS.SUPPLIERS, JSON.stringify(mockSuppliers));
      }
      if (!localStorage.getItem(STORAGE_KEYS.TRANSACTIONS)) {
        localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(mockTransactions));
      }
      this.initialized = true;
    } catch (error) {
      console.error('Error initializing storage:', error);
    }
  }

  // User management
  getUsers() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USERS);
      return data ? JSON.parse(data) : mockUsers;
    } catch (error) {
      console.error('Error getting users:', error);
      return mockUsers;
    }
  }

  addUser(user) {
    try {
      const users = this.getUsers();
      const newUser = { ...user, id: this.generateId('user') };
      users.push(newUser);
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
      return newUser;
    } catch (error) {
      console.error('Error adding user:', error);
      return null;
    }
  }

  updateUser(userId, updates) {
    try {
      const users = this.getUsers();
      const index = users.findIndex(u => u.id === userId);
      if (index !== -1) {
        users[index] = { ...users[index], ...updates };
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
        return users[index];
      }
      return null;
    } catch (error) {
      console.error('Error updating user:', error);
      return null;
    }
  }

  authenticateUser(email, password) {
    try {
      const users = this.getUsers();
      const user = users.find(u => u.email === email && u.password === password);
      if (user) {
        // ensure stored user role is normalized to lowercase
        const normalized = { ...user, role: user.role.toLowerCase() };
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(normalized));
        return normalized;
      }
      return null;
    } catch (error) {
      console.error('Error authenticating user:', error);
      return null;
    }
  }

  getCurrentUser() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      const user = data ? JSON.parse(data) : null;
      if (user && user.role) {
        user.role = user.role.toLowerCase();
      }
      return user;
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  }

  logout() {
    try {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      return true;
    } catch (error) {
      console.error('Error logging out:', error);
      return false;
    }
  }

  // Product management
  getProducts() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      return data ? JSON.parse(data) : mockProducts;
    } catch (error) {
      console.error('Error getting products:', error);
      return mockProducts;
    }
  }

  addProduct(product) {
    try {
      const products = this.getProducts();
      const newProduct = { ...product, id: this.generateId('prod') };
      products.push(newProduct);
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
      return newProduct;
    } catch (error) {
      console.error('Error adding product:', error);
      return null;
    }
  }

  updateProduct(productId, updates) {
    try {
      const products = this.getProducts();
      const index = products.findIndex(p => p.id === productId);
      if (index !== -1) {
        products[index] = { ...products[index], ...updates };
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
        return products[index];
      }
      return null;
    } catch (error) {
      console.error('Error updating product:', error);
      return null;
    }
  }

  deleteProduct(productId) {
    try {
      const products = this.getProducts();
      const filtered = products.filter(p => p.id !== productId);
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Error deleting product:', error);
      return false;
    }
  }

  // Customer management
  getCustomers() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CUSTOMERS);
      return data ? JSON.parse(data) : mockCustomers;
    } catch (error) {
      console.error('Error getting customers:', error);
      return mockCustomers;
    }
  }

  addCustomer(customer) {
    try {
      const customers = this.getCustomers();
      const newCustomer = { ...customer, id: this.generateId('cust') };
      customers.push(newCustomer);
      localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers));
      return newCustomer;
    } catch (error) {
      console.error('Error adding customer:', error);
      return null;
    }
  }

  updateCustomer(customerId, updates) {
    try {
      const customers = this.getCustomers();
      const index = customers.findIndex(c => c.id === customerId);
      if (index !== -1) {
        customers[index] = { ...customers[index], ...updates };
        localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers));
        return customers[index];
      }
      return null;
    } catch (error) {
      console.error('Error updating customer:', error);
      return null;
    }
  }

  deleteCustomer(customerId) {
    try {
      const customers = this.getCustomers();
      const filtered = customers.filter(c => c.id !== customerId);
      localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Error deleting customer:', error);
      return false;
    }
  }

  // Supplier management
  getSuppliers() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SUPPLIERS);
      return data ? JSON.parse(data) : mockSuppliers;
    } catch (error) {
      console.error('Error getting suppliers:', error);
      return mockSuppliers;
    }
  }

  addSupplier(supplier) {
    try {
      const suppliers = this.getSuppliers();
      const newSupplier = { ...supplier, id: this.generateId('supp') };
      suppliers.push(newSupplier);
      localStorage.setItem(STORAGE_KEYS.SUPPLIERS, JSON.stringify(suppliers));
      return newSupplier;
    } catch (error) {
      console.error('Error adding supplier:', error);
      return null;
    }
  }

  updateSupplier(supplierId, updates) {
    try {
      const suppliers = this.getSuppliers();
      const index = suppliers.findIndex(s => s.id === supplierId);
      if (index !== -1) {
        suppliers[index] = { ...suppliers[index], ...updates };
        localStorage.setItem(STORAGE_KEYS.SUPPLIERS, JSON.stringify(suppliers));
        return suppliers[index];
      }
      return null;
    } catch (error) {
      console.error('Error updating supplier:', error);
      return null;
    }
  }

  deleteSupplier(supplierId) {
    try {
      const suppliers = this.getSuppliers();
      const filtered = suppliers.filter(s => s.id !== supplierId);
      localStorage.setItem(STORAGE_KEYS.SUPPLIERS, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Error deleting supplier:', error);
      return false;
    }
  }

  // Transaction management
  getTransactions() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
      if (data) {
        const transactions = JSON.parse(data);
        return transactions.map(t => ({
          ...t,
          transactionDate: new Date(t.transactionDate)
        }));
      }
      return mockTransactions;
    } catch (error) {
      console.error('Error getting transactions:', error);
      return mockTransactions;
    }
  }

  addTransaction(transaction) {
    try {
      const transactions = this.getTransactions();
      const newTransaction = { 
        ...transaction, 
        id: this.generateId('trans'),
        transactionDate: transaction.transactionDate instanceof Date 
          ? transaction.transactionDate 
          : new Date(transaction.transactionDate)
      };
      
      // Update product stock
      if (transaction.items) {
        transaction.items.forEach(item => {
          this.updateProduct(item.productId, {
            stock: Math.max(0, (this.getProductById(item.productId)?.stock || 0) - item.quantity)
          });
        });
      }
      
      transactions.push(newTransaction);
      localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
      return newTransaction;
    } catch (error) {
      console.error('Error adding transaction:', error);
      return null;
    }
  }

  // Helper methods
  getProductById(productId) {
    const products = this.getProducts();
    return products.find(p => p.id === productId);
  }

  getCustomerById(customerId) {
    const customers = this.getCustomers();
    return customers.find(c => c.id === customerId);
  }

  getSupplierById(supplierId) {
    const suppliers = this.getSuppliers();
    return suppliers.find(s => s.id === supplierId);
  }

  getLowStockProducts() {
    const products = this.getProducts();
    return products.filter(p => p.stock < p.minStock);
  }

  generateId = (prefix) => {
    return `${prefix}_${Date.now()}`;
  }

  clearAllData() {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        if (key !== STORAGE_KEYS.CURRENT_USER && key !== STORAGE_KEYS.THEME) {
          localStorage.removeItem(key);
        }
      });
      this.initialized = false;
      return true;
    } catch (error) {
      console.error('Error clearing data:', error);
      return false;
    }
  }
}

export const StorageService = new StorageServiceClass();
