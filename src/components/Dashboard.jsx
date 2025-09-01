import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import IncomeForm from './IncomeForm';
import ExpenseForm from './ExpenseForm';
import Summary from './Summary';
import ExpenseChart from './ExpenseChart';
import CurrencySelector from './CurrencySelector';
import { v4 as uuidv4 } from 'uuid';

function Dashboard({ onLogout }) {
  const [income, setIncome] = useState(100000);
  const [expenses, setExpenses] = useState([]);
  const [currency, setCurrency] = useState('USD');
  const [showIncomeForm, setShowIncomeForm] = useState(false);
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [showCurrencySelector, setShowCurrencySelector] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentUser] = useState(localStorage.getItem('currentUser') || 'user');

  useEffect(() => {
    setIsLoading(true);
    const savedIncome = localStorage.getItem(`income_${currentUser}`);
    const savedExpenses = localStorage.getItem(`expenses_${currentUser}`);
    const savedCurrency = localStorage.getItem(`currency_${currentUser}`);
    
    if (savedIncome) {
      setIncome(Number(savedIncome));
    }
    
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses));
    }

    if (savedCurrency) {
      setCurrency(savedCurrency);
    }

    setTimeout(() => setIsLoading(false), 500);
  }, [currentUser]);

  const saveIncomeToStorage = (newIncome) => {
    setIncome(newIncome);
    localStorage.setItem(`income_${currentUser}`, newIncome.toString());
  };

  const saveCurrencyToStorage = (newCurrency) => {
    setCurrency(newCurrency);
    localStorage.setItem(`currency_${currentUser}`, newCurrency);
  };

  const saveExpensesToStorage = (newExpenses) => {
    setExpenses(newExpenses);
    localStorage.setItem(`expenses_${currentUser}`, JSON.stringify(newExpenses));
  };

  const handleAddExpense = (expenseData) => {
    const newExpense = {
      id: uuidv4(),
      ...expenseData,
    };
    const updatedExpenses = [...expenses, newExpense];
    saveExpensesToStorage(updatedExpenses);
    setShowExpenseForm(false);
  };

  const handleUpdateExpense = (expenseData) => {
    const updatedExpenses = expenses.map(expense => 
      expense.id === editingExpense.id ? { ...editingExpense, ...expenseData } : expense
    );
    saveExpensesToStorage(updatedExpenses);
    setEditingExpense(null);
    setShowExpenseForm(false);
  };

  const handleDeleteExpense = (expenseId) => {
    const updatedExpenses = expenses.filter(expense => expense.id !== expenseId);
    saveExpensesToStorage(updatedExpenses);
  };

  const handleEditExpense = (expense) => {
    setEditingExpense(expense);
    setShowExpenseForm(true);
  };

  const handleShareData = () => {
    const shareId = uuidv4();
    const shareData = {
      income,
      expenses,
      currency,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(`shared_${shareId}`, JSON.stringify(shareData));
    
    const shareUrl = `${window.location.origin}/shared/${shareId}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      alert(`Share URL copied to clipboard: ${shareUrl}`);
    });
  };

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const savings = income - totalExpenses;
  const expenseLimit = 70000;

  // if (isLoading) {
  //   return (
  //     <div className="dashboard loading-state">
  //       <div className="loading-spinner">
  //         <div className="spinner"></div>
  //         <p>Loading your financial data...</p>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <div className="dashboard fade-in">
      <header className="dashboard-header">
        <div className="header-left">
          <h1 className="dashboard-title">💰 Expense Tracker</h1>
          <div className="currency-display" onClick={() => setShowCurrencySelector(true)}>
            <span className="currency-icon">{currency === 'USD' ? '$' : currency === 'INR' ? '₹' : '€'}</span>
            <span className="currency-code">{currency}</span>
            <span className="currency-arrow">▼</span>
          </div>
        </div>
        <div className="header-actions">
          <div className="user-info">
            <div className="user-avatar">{currentUser.charAt(0).toUpperCase()}</div>
            <span className="user-name">Welcome, {currentUser}</span>
          </div>
          <Link to="/news" className="btn btn-primary" style={{ marginRight: "10px" }}>
            📰 News
          </Link>
          <button onClick={onLogout} className="btn btn-secondary logout-btn">
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="dashboard-grid">
          <div className="summary-section">
            <Summary 
              income={income}
              expenses={totalExpenses}
              savings={savings}
              limit={expenseLimit}
              currency={currency}
            />
            
            <div className="action-buttons slide-up">
              <button 
                onClick={() => setShowIncomeForm(true)}
                className="btn btn-primary action-btn"
              >
                <span className="btn-icon">💼</span>
                Manage Income
              </button>
              <button 
                onClick={() => setShowExpenseForm(true)}
                className="btn btn-primary action-btn"
              >
                <span className="btn-icon">➕</span>
                Add Expense
              </button>
              <button 
                onClick={handleShareData}
                className="btn btn-accent action-btn"
              >
                <span className="btn-icon">🔗</span>
                Share Data
              </button>
            </div>
          </div>

          <div className="chart-section">
            <ExpenseChart expenses={expenses} currency={currency} />
          </div>
        </div>

        <div className="expenses-list slide-up">
          <h3>Recent Expenses</h3>
          {expenses.length === 0 ? (
            <div className="no-expenses">
              <div className="empty-state-icon">📊</div>
              <p>No expenses recorded yet</p>
              <p className="empty-state-subtitle">Start by adding your first expense</p>
            </div>
          ) : (
            <div className="expense-items">
              {expenses.map((expense, index) => (
                <div 
                  key={expense.id} 
                  className="expense-item"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="expense-info">
                    <div className="expense-category">
                      <span className="category-icon">{getCategoryIcon(expense.category)}</span>
                      <span>{expense.category}</span>
                    </div>
                    <span className="expense-amount">
                      {getCurrencySymbol(currency)}{expense.amount.toLocaleString()}
                    </span>
                    <span className="expense-date">{expense.date}</span>
                  </div>
                  <div className="expense-actions">
                    <button 
                      onClick={() => handleEditExpense(expense)}
                      className="btn btn-small btn-secondary edit-btn"
                    >
                      ✏️
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDeleteExpense(expense.id)}
                      className="btn btn-small btn-danger delete-btn"
                    >
                      🗑️
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showIncomeForm && (
        <IncomeForm 
          currentIncome={income}
          currency={currency}
          onSave={saveIncomeToStorage}
          onClose={() => setShowIncomeForm(false)}
        />
      )}

      {showExpenseForm && (
        <ExpenseForm 
          expense={editingExpense}
          currency={currency}
          onSave={editingExpense ? handleUpdateExpense : handleAddExpense}
          onClose={() => {
            setShowExpenseForm(false);
            setEditingExpense(null);
          }}
        />
      )}

      {showCurrencySelector && (
        <CurrencySelector 
          currentCurrency={currency}
          onSave={saveCurrencyToStorage}
          onClose={() => setShowCurrencySelector(false)}
        />
      )}
    </div>
  );
}

function getCategoryIcon(category) {
  const icons = {
    'Food & Dining': '🍽️',
    'Transportation': '🚗',
    'Shopping': '🛍️',
    'Entertainment': '🎬',
    'Bills & Utilities': '💡',
    'Healthcare': '🏥',
    'Education': '📚',
    'Travel': '✈️',
    'Other': '📦'
  };
  return icons[category] || '📦';
}

function getCurrencySymbol(currency) {
  const symbols = {
    'USD': '$',
    'INR': '₹',
    'EUR': '€',
    'GBP': '£',
    'JPY': '¥'
  };
  return symbols[currency] || '$';
}

export default Dashboard;
