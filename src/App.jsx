import React, { useState, useEffect, useMemo } from 'react';
import { PlusCircle, TrendingUp, TrendingDown, IndianRupee, Calendar, Tag, Trash2, Edit2, Filter, Eye, EyeOff } from 'lucide-react';

const CATEGORIES = [
  { name: 'Food', color: 'bg-red-500', type: 'expense' },
  { name: 'Transport', color: 'bg-blue-500', type: 'expense' },
  { name: 'Entertainment', color: 'bg-purple-500', type: 'expense' },
  { name: 'Shopping', color: 'bg-pink-500', type: 'expense' },
  { name: 'Bills', color: 'bg-orange-500', type: 'expense' },
  { name: 'Health', color: 'bg-green-500', type: 'expense' },
  { name: 'Salary', color: 'bg-emerald-500', type: 'income' },
  { name: 'Freelance', color: 'bg-cyan-500', type: 'income' },
  { name: 'Investment', color: 'bg-indigo-500', type: 'income' },
];

const initialTransactions = [
  { id: 1, amount: 5000, category: 'Salary', type: 'income', date: '2025-01-20', description: 'Monthly salary', tags: ['work'] },
  { id: 2, amount: 25, category: 'Food', type: 'expense', date: '2025-01-19', description: 'Coffee shop', tags: ['coffee', 'morning'] },
  { id: 3, amount: 120, category: 'Shopping', type: 'expense', date: '2025-01-18', description: 'Groceries', tags: ['weekly'] },
  { id: 4, amount: 45, category: 'Transport', type: 'expense', date: '2025-01-17', description: 'Uber ride', tags: ['commute'] },
];

function TransactionForm({ onAddTransaction, editingTransaction, onCancelEdit }) {
  const [formData, setFormData] = useState({
    amount: '',
    category: '',
    type: 'expense',
    date: new Date().toISOString().split('T')[0],
    description: '',
    tags: ''
  });

  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (editingTransaction) {
      setFormData({
        ...editingTransaction,
        tags: editingTransaction.tags.join(', ')
      });
      setShowForm(true);
    }
  }, [editingTransaction]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.amount && formData.category && formData.description) {
      const transaction = {
        ...formData,
        amount: parseFloat(formData.amount),
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        id: editingTransaction ? editingTransaction.id : Date.now()
      };

      onAddTransaction(transaction);

      // Reset form
      setFormData({
        amount: '',
        category: '',
        type: 'expense',
        date: new Date().toISOString().split('T')[0],
        description: '',
        tags: ''
      });
      setShowForm(false);
      if (onCancelEdit) onCancelEdit();
    }
  };

  const availableCategories = CATEGORIES.filter(cat => cat.type === formData.type);

  if (!showForm && !editingTransaction) {
    return (
      <button
        onClick={() => setShowForm(true)}
        className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 mb-6 font-semibold"
      >
        <PlusCircle size={20} />
        Add Transaction
      </button>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6 border">
      <h3 className="text-xl font-semibold mb-4">
        {editingTransaction ? 'Edit Transaction' : 'Add New Transaction'}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
          <select
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value, category: '' })}
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
          <input
            type="number"
            step="0.01"
            placeholder="0.00"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select category</option>
            {availableCategories.map(cat => (
              <option key={cat.name} value={cat.name}>{cat.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <input
            type="text"
            placeholder="What was this for?"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Tags (comma separated)</label>
          <input
            type="text"
            placeholder="work, coffee, weekly"
            value={formData.tags}
            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button
          onClick={handleSubmit}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium"
        >
          {editingTransaction ? 'Update' : 'Add'} Transaction
        </button>
        <button
          onClick={() => {
            setShowForm(false);
            if (onCancelEdit) onCancelEdit();
          }}
          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

function StatsCard({ title, amount, icon: Icon, trend, color = "text-gray-800" }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className={`text-2xl font-bold ${color}`}>Rs{Math.abs(amount).toFixed(2)}</p>
          {trend && (
            <p className={`text-sm ${trend > 0 ? 'text-green-600' : 'text-red-600'} flex items-center gap-1`}>
              {trend > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              {Math.abs(trend)}% from last period
            </p>
          )}
        </div>
        <Icon size={32} className="text-gray-400" />
      </div>
    </div>
  );
}

function TransactionList({ transactions, onDeleteTransaction, onEditTransaction, filters }) {
  const [showBalances, setShowBalances] = useState(true);

  const filteredTransactions = transactions.filter(transaction => {
    if (filters.type && transaction.type !== filters.type) return false;
    if (filters.category && transaction.category !== filters.category) return false;
    if (filters.dateFrom && transaction.date < filters.dateFrom) return false;
    if (filters.dateTo && transaction.date > filters.dateTo) return false;
    if (filters.searchTerm &&
      !transaction.description.toLowerCase().includes(filters.searchTerm.toLowerCase()) &&
      !transaction.tags.some(tag => tag.toLowerCase().includes(filters.searchTerm.toLowerCase()))) {
      return false;
    }
    return true;
  });

  const getCategoryInfo = (categoryName) => {
    return CATEGORIES.find(cat => cat.name === categoryName) || { color: 'bg-gray-500' };
  };

  return (
    <div className="bg-white rounded-lg shadow-md border">
      <div className="p-6 border-b flex justify-between items-center">
        <h3 className="text-xl font-semibold">Recent Transactions</h3>
        <button
          onClick={() => setShowBalances(!showBalances)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
        >
          {showBalances ? <EyeOff size={20} /> : <Eye size={20} />}
          {showBalances ? 'Hide' : 'Show'} Amounts
        </button>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {filteredTransactions.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            No transactions match your current filters.
          </div>
        ) : (
          filteredTransactions.map(transaction => {
            const categoryInfo = getCategoryInfo(transaction.category);
            return (
              <div key={transaction.id} className="p-4 border-b last:border-b-0 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${categoryInfo.color}`}></div>
                    <div>
                      <p className="font-medium text-gray-800">{transaction.description}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar size={14} />
                        <span>{new Date(transaction.date).toLocaleDateString()}</span>
                        <Tag size={14} className="ml-2" />
                        <span>{transaction.category}</span>
                        {transaction.tags.length > 0 && (
                          <span className="text-gray-400">• {transaction.tags.join(', ')}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {showBalances && (
                      <span className={`font-bold ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                        }`}>
                        {transaction.type === 'income' ? '+' : '-'}Rs{transaction.amount.toFixed(2)}
                      </span>
                    )}
                    <div className="flex gap-1">
                      <button
                        onClick={() => onEditTransaction(transaction)}
                        className="p-1 text-gray-400 hover:text-blue-600"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => onDeleteTransaction(transaction.id)}
                        className="p-1 text-gray-400 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

function FilterPanel({ filters, onFilterChange }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md border mb-6">
      <div className="flex items-center gap-2 mb-3">
        <Filter size={20} />
        <h3 className="font-semibold">Filters</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <input
          type="text"
          placeholder="Search transactions..."
          value={filters.searchTerm}
          onChange={(e) => onFilterChange('searchTerm', e.target.value)}
          className="p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={filters.type}
          onChange={(e) => onFilterChange('type', e.target.value)}
          className="p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          value={filters.category}
          onChange={(e) => onFilterChange('category', e.target.value)}
          className="p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Categories</option>
          {CATEGORIES.map(cat => (
            <option key={cat.name} value={cat.name}>{cat.name}</option>
          ))}
        </select>

        <input
          type="date"
          value={filters.dateFrom}
          onChange={(e) => onFilterChange('dateFrom', e.target.value)}
          className="p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="From date"
        />

        <input
          type="date"
          value={filters.dateTo}
          onChange={(e) => onFilterChange('dateTo', e.target.value)}
          className="p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="To date"
        />
      </div>

      <button
        onClick={() => onFilterChange('clear', null)}
        className="mt-3 px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded text-sm"
      >
        Clear Filters
      </button>
    </div>
  );
}

export default function FinanceTracker() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [filters, setFilters] = useState({
    type: '',
    category: '',
    dateFrom: '',
    dateTo: '',
    searchTerm: ''
  });

  // Calculate statistics using useMemo for performance
  const stats = useMemo(() => {
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const balance = totalIncome - totalExpenses;

    return { totalIncome, totalExpenses, balance };
  }, [transactions]);

  const handleAddOrUpdateTransaction = (transaction) => {
    if (editingTransaction) {
      setTransactions(transactions.map(t =>
        t.id === transaction.id ? transaction : t
      ));
      setEditingTransaction(null);
    } else {
      setTransactions([transaction, ...transactions]);
    }
  };

  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const handleEditTransaction = (transaction) => {
    setEditingTransaction(transaction);
  };

  const handleFilterChange = (filterType, value) => {
    if (filterType === 'clear') {
      setFilters({
        type: '',
        category: '',
        dateFrom: '',
        dateTo: '',
        searchTerm: ''
      });
    } else {
      setFilters({ ...filters, [filterType]: value });
    }
  };

  // Sort transactions by date (newest first)
  const sortedTransactions = [...transactions].sort((a, b) =>
    new Date(b.date) - new Date(a.date)
  );

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gray-50 min-h-screen">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Personal Finance Tracker</h1>
        <p className="text-gray-600">Track your income and expenses</p>
      </header>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatsCard
          title="Total Balance"
          amount={stats.balance}
          icon={IndianRupee}
          color={stats.balance >= 0 ? "text-green-600" : "text-red-600"}
        />
        <StatsCard
          title="Total Income"
          amount={stats.totalIncome}
          icon={TrendingUp}
          color="text-green-600"
        />
        <StatsCard
          title="Total Expenses"
          amount={stats.totalExpenses}
          icon={TrendingDown}
          color="text-red-600"
        />
      </div>

      <TransactionForm
        onAddTransaction={handleAddOrUpdateTransaction}
        editingTransaction={editingTransaction}
        onCancelEdit={() => setEditingTransaction(null)}
      />

      <FilterPanel
        filters={filters}
        onFilterChange={handleFilterChange}
      />

      <TransactionList
        transactions={sortedTransactions}
        onDeleteTransaction={handleDeleteTransaction}
        onEditTransaction={handleEditTransaction}
        filters={filters}
      />
    </div>
  );
}