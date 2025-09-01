import { useState, useEffect } from 'react';

function CurrencySelector({ currentCurrency, onSave, onClose }) {
  const [selectedCurrency, setSelectedCurrency] = useState(currentCurrency);
  const [rates, setRates] = useState({});

  const currencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸' },
    { code: 'INR', name: 'Indian Rupee', symbol: '₹', flag: '🇮🇳' },
    { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺' },
    { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵' }
  ];

  useEffect(() => {
    if (!selectedCurrency) return;
    fetch(`https://api.exchangerate.host/latest?base=${selectedCurrency}`)
      .then(res => res.json())
      .then(data => setRates(data.rates))
      .catch(err => console.error(err));
  }, [selectedCurrency]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(selectedCurrency, rates);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal currency-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>💱 Select Currency</h2>
          <button onClick={onClose} className="close-button">×</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="currency-grid">
            {currencies.map(currency => (
              <div 
                key={currency.code}
                className={`currency-option ${selectedCurrency === currency.code ? 'selected' : ''}`}
                onClick={() => setSelectedCurrency(currency.code)}
              >
                <div className="currency-flag">{currency.flag}</div>
                <div className="currency-info">
                  <div className="currency-symbol">{currency.symbol}</div>
                  <div className="currency-name">{currency.name}</div>
                  <div className="currency-code">{currency.code}</div>
                </div>
                <div className="currency-check">
                  {selectedCurrency === currency.code && '✓'}
                </div>
              </div>
            ))}
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Currency
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CurrencySelector;
