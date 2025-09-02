import React, { createContext, useContext, useState } from 'react';

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface DataContextType {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  totalIncome: number;
  totalExpenses: number;
  balance: number;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

const mockTransactions: Transaction[] = [
  { id: '1', type: 'income', amount: 75000, category: 'Salary', description: 'Monthly salary', date: '2024-12-01' },
  { id: '2', type: 'expense', amount: 18000, category: 'Rent', description: 'Monthly rent', date: '2024-12-01' },
  { id: '3', type: 'expense', amount: 4500, category: 'Groceries', description: 'Weekly groceries', date: '2024-12-02' },
  { id: '4', type: 'expense', amount: 750, category: 'Entertainment', description: 'Movie tickets', date: '2024-12-03' },
  { id: '5', type: 'income', amount: 3000, category: 'Freelance', description: 'Web design project', date: '2024-12-04' },
];

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    setTransactions(prev => [...prev, newTransaction]);
  };

  const updateTransaction = (id: string, updatedTransaction: Partial<Transaction>) => {
    setTransactions(prev =>
      prev.map(transaction =>
        transaction.id === id ? { ...transaction, ...updatedTransaction } : transaction
      )
    );
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(transaction => transaction.id !== id));
  };

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  return (
    <DataContext.Provider value={{
      transactions,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      totalIncome,
      totalExpenses,
      balance,
    }}>
      {children}
    </DataContext.Provider>
  );
};