// Mock data for POS application
export const mockUsers = [
  {
    id: 'user_1',
    name: 'Admin User',
    email: 'admin@posapp.com',
    password: 'admin123',
    role: 'admin',
    phone: '08123456789'
  },
  {
    id: 'user_2',
    name: 'Manager User',
    email: 'manager@posapp.com',
    password: 'manager123',
    role: 'manager',
    phone: '08198765432'
  },
  {
    id: 'user_3',
    name: 'Cashier 1',
    email: 'cashier1@posapp.com',
    password: 'cashier123',
    role: 'cashier',
    phone: '08111223344'
  },
  {
    id: 'user_4',
    name: 'Cashier 2',
    email: 'cashier2@posapp.com',
    password: 'cashier123',
    role: 'cashier',
    phone: '08155667788'
  },
  {
    id: 'user_5',
    name: 'Cashier 3',
    email: 'cashier3@posapp.com',
    password: 'cashier123',
    role: 'cashier',
    phone: '08199001122'
  }
];

export const mockProducts = [
  {
    id: 'prod_1',
    name: 'Laptop',
    sku: 'LAP-001',
    category: 'Electronics',
    costPrice: 8000000,
    retailPrice: 10000000,
    wholesalePrice: 9500000,
    distributorPrice: 9200000,
    stock: 5,
    minStock: 2,
    unit: 'pcs'
  },
  {
    id: 'prod_2',
    name: 'Mouse',
    sku: 'MOU-001',
    category: 'Accessories',
    costPrice: 150000,
    retailPrice: 200000,
    wholesalePrice: 180000,
    distributorPrice: 170000,
    stock: 50,
    minStock: 10,
    unit: 'pcs'
  },
  {
    id: 'prod_3',
    name: 'Keyboard',
    sku: 'KEY-001',
    category: 'Accessories',
    costPrice: 300000,
    retailPrice: 450000,
    wholesalePrice: 400000,
    distributorPrice: 380000,
    stock: 30,
    minStock: 5,
    unit: 'pcs'
  },
  {
    id: 'prod_4',
    name: 'Monitor',
    sku: 'MON-001',
    category: 'Electronics',
    costPrice: 2000000,
    retailPrice: 2500000,
    wholesalePrice: 2400000,
    distributorPrice: 2300000,
    stock: 8,
    minStock: 2,
    unit: 'pcs'
  },
  {
    id: 'prod_5',
    name: 'USB Cable',
    sku: 'USB-001',
    category: 'Accessories',
    costPrice: 25000,
    retailPrice: 50000,
    wholesalePrice: 40000,
    distributorPrice: 35000,
    stock: 100,
    minStock: 20,
    unit: 'pcs'
  }
];

export const mockCustomers = [
  {
    id: 'cust_1',
    name: 'PT Maju Jaya',
    email: 'marajaya@email.com',
    phone: '021-1234567',
    address: 'Jl. Sudirman No. 100, Jakarta',
    city: 'Jakarta',
    priceType: 'Retail'
  },
  {
    id: 'cust_2',
    name: 'Toko Elektronik Sejahtera',
    email: 'elektronik@email.com',
    phone: '031-9876543',
    address: 'Jl. Ahmad Yani No. 50, Surabaya',
    city: 'Surabaya',
    priceType: 'Wholesale'
  },
  {
    id: 'cust_3',
    name: 'Distributor Komputer Nusantara',
    email: 'distributor@email.com',
    phone: '062-5555555',
    address: 'Jl. Gatot Subroto No. 200, Bandung',
    city: 'Bandung',
    priceType: 'Distributor'
  }
];

export const mockSuppliers = [
  {
    id: 'supp_1',
    name: 'CV Terangi Elektronik',
    contactPerson: 'Budi Santoso',
    email: 'terangi@supplier.com',
    phone: '024-1111111',
    address: 'Jl. Diponegoro No. 10, Semarang',
    city: 'Semarang',
    paymentTerms: '30 hari'
  },
  {
    id: 'supp_2',
    name: 'PT Global Teknologi Utama',
    contactPerson: 'Siti Nurhaliza',
    email: 'globaltech@supplier.com',
    phone: '0274-2222222',
    address: 'Jl. Malioboro No. 50, Yogyakarta',
    city: 'Yogyakarta',
    paymentTerms: '60 hari'
  }
];

export const mockTransactions = [
  {
    id: 'trans_1',
    transactionDate: new Date(2025, 1, 5),
    customerId: 'cust_1',
    type: 'Sales',
    items: [
      { productId: 'prod_1', quantity: 1, price: 10000000 },
      { productId: 'prod_2', quantity: 2, price: 200000 }
    ],
    subtotal: 10400000,
    tax: 1040000,
    total: 11440000,
    paymentMethod: 'Transfer',
    status: 'Completed',
    userId: 'user_3'
  },
  {
    id: 'trans_2',
    transactionDate: new Date(2025, 1, 6),
    customerId: 'cust_2',
    type: 'Sales',
    items: [
      { productId: 'prod_4', quantity: 2, price: 2500000 }
    ],
    subtotal: 5000000,
    tax: 500000,
    total: 5500000,
    paymentMethod: 'Cash',
    status: 'Completed',
    userId: 'user_4'
  },
  {
    id: 'trans_3',
    transactionDate: new Date(2025, 1, 7),
    customerId: 'cust_3',
    type: 'Sales',
    items: [
      { productId: 'prod_3', quantity: 5, price: 450000 },
      { productId: 'prod_5', quantity: 10, price: 50000 }
    ],
    subtotal: 2750000,
    tax: 275000,
    total: 3025000,
    paymentMethod: 'Credit Card',
    status: 'Completed',
    userId: 'user_1'
  }
];
