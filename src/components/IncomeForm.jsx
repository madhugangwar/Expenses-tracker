import { useState } from 'react';

function IncomeForm({ currentIncome, currency, onSave, onClose }) {
  const [income, setIncome] = useState(currentIncome);
  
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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (income && income > 0) {
      onSave(Number(income));
      onClose();
    }
  };

  const handleReset = () => {
    setIncome(100000);
  };

  return (
    <div className="modal-overlay fade-in">
      <div className="modal slide-in">
        <div className="modal-header">
          <h2>💼 Manage Income</h2>
          <button onClick={onClose} className="close-button">×</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="income">Monthly Income ({getCurrencySymbol(currency)})</label>
            <div className="input-wrapper">
              <span className="input-prefix">{getCurrencySymbol(currency)}</span>
            <input
              type="number"
              id="income"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
                className="form-input currency-input"
              placeholder="Enter your monthly income"
              min="0"
              step="0.01"
              required
            />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" onClick={handleReset} className="btn btn-secondary">
              Reset to Default
            </button>
            <button type="submit" className="btn btn-primary">
              Save Income
            </button>
          </div>
        </form>

        <div className="current-income">
          <p>Current Income: <strong>{getCurrencySymbol(currency)}{currentIncome.toLocaleString()}</strong></p>
        </div>
      </div>
    </div>
  );
}

export default IncomeForm;