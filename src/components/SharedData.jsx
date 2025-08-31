import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Summary from './Summary';
import ExpenseChart from './ExpenseChart';

function SharedData() {
  const { id } = useParams();
  const [sharedData, setSharedData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const data = localStorage.getItem(`shared_${id}`);
    
    if (data) {
      try {
        const parsedData = JSON.parse(data);
        setSharedData(parsedData);
      } catch (err) {
        setError('Invalid shared data format');
      }
    } else {
      setError('Shared data not found');
    }
    
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="shared-data-container loading-state">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading shared data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="shared-data-container fade-in">
        <div className="error-container">
          <div className="error-icon">❌</div>
          <h2>Oops! Something went wrong</h2>
          <p>{error}</p>
          <a href="/" className="btn btn-primary">Go to Login</a>
        </div>
      </div>
    );
  }

  const { income, expenses, currency = 'USD' } = sharedData;
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const savings = income - totalExpenses;
  const expenseLimit = 70000;
  
  const getCurrencySymbol = (curr) => {
    const symbols = {
      'USD': '$',
      'INR': '₹',
      'EUR': '€',
      'GBP': '£',
      'JPY': '¥'
    };
    return symbols[curr] || '$';
  };

  return (
    <div className="shared-data-container fade-in">
      <header className="shared-header">
        <h1>🔗 Shared Expense Data</h1>
        <div className="shared-info">
          <div className="shared-badge">
            <span className="badge-icon">👁️</span>
            <span>Read-only view</span>
          </div>
          <span className="shared-date">Shared on {new Date(sharedData.timestamp).toLocaleDateString()}</span>
          <a href="/" className="btn btn-secondary">Go to Login</a>
        </div>
      </header>

      <div className="shared-content">
        <div className="dashboard-grid">
          <div className="summary-section">
            <Summary 
              income={income}
              expenses={totalExpenses}
              savings={savings}
              limit={expenseLimit}
              currency={currency}
            />
          </div>

          <div className="chart-section">
            <ExpenseChart expenses={expenses} currency={currency} />
          </div>
        </div>

        <div className="expenses-list slide-up">
          <h3>Expense Details</h3>
          {expenses.length === 0 ? (
            <div className="no-expenses">
              <div className="empty-state-icon">📊</div>
              <p>No expenses in this shared data</p>
            </div>
          ) : (
            <div className="expense-items">
              {expenses.map((expense, index) => (
                <div 
                  key={expense.id} 
                  className="expense-item shared"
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
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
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

export default SharedData;