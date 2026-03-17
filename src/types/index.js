// Enums and Types untuk POS System

export const UserRole = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  CASHIER: 'cashier'
};

export const TransactionType = {
  SALES: 'sales',
  PURCHASE: 'purchase',
  RETURN: 'return'
};

export const PriceType = {
  RETAIL: 'retail',
  WHOLESALE: 'wholesale',
  DISTRIBUTOR: 'distributor'
};

export const PaymentMethod = {
  CASH: 'cash',
  CREDIT_CARD: 'credit_card',
  DEBIT_CARD: 'debit_card',
  TRANSFER: 'transfer',
  CHEQUE: 'cheque'
};

// Tidak perlu export sebagai konstanta karena sudah menggunakan object
