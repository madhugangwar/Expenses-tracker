function Summary({ income, expenses, savings, limit, currency }) {
  const progressPercentage = Math.min((expenses / limit) * 100, 100);
  const isOverLimit = expenses > limit;
  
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

  const formatAmount = (amount) => {
    return `${getCurrencySymbol(currency)}${amount.toLocaleString()}`;
  };

  return (
    <div className="summary-card slide-up">
      <div className="summary-header">
        <h2>📊 Financial Summary</h2>
        <div className="summary-pulse"></div>
      </div>
      
      <div className="summary-stats">
        <div className="stat-item income-stat">
          <span className="stat-label">Total Income</span>
          <span className="stat-value income">{formatAmount(income)}</span>
          <div className="stat-trend positive">↗️ +2.5%</div>
        </div>
        
        <div className="stat-item expenses-stat">
          <span className="stat-label">Total Expenses</span>
          <span className="stat-value expenses">{formatAmount(expenses)}</span>
          <div className="stat-trend negative">↘️ -1.2%</div>
        </div>
        
        <div className="stat-item savings-stat">
          <span className="stat-label">Savings</span>
          <span className={`stat-value ${savings >= 0 ? 'savings-positive' : 'savings-negative'}`}>
            {formatAmount(savings)}
          </span>
          <div className={`stat-trend ${savings >= 0 ? 'positive' : 'negative'}`}>
            {savings >= 0 ? '💰 Good' : '⚠️ Low'}
          </div>
        </div>
        
        <div className="stat-item limit-stat">
          <span className="stat-label">Expense Limit</span>
          <span className="stat-value limit">{formatAmount(limit)}</span>
          <div className="stat-trend neutral">🎯 Target</div>
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-header">
          <span>Expense Usage</span>
          <span className={`progress-percentage ${isOverLimit ? 'over-limit pulse' : ''}`}>
            {progressPercentage.toFixed(1)}%
          </span>
        </div>
        
        <div className="progress-bar">
          <div 
            className={`progress-fill ${isOverLimit ? 'over-limit' : ''}`}
            style={{ width: `${Math.min(progressPercentage, 100)}%` }}
          ></div>
        </div>
        
        {isOverLimit && (
          <div className="warning-message shake">
            ⚠️ Warning: You have exceeded your expense limit by {formatAmount(expenses - limit)}!
          </div>
        )}
      </div>
    </div>
  );
}

export default Summary;