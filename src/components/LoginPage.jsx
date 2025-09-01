import { useState } from 'react';

function LoginPage({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showForgot, setShowForgot] = useState(false);
  const [forgotUser, setForgotUser] = useState('');
  const [resetMessage, setResetMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (isSignup) {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const existingUser = users.find(user => user.username === username);
      
      if (existingUser) {
        setError('Username already exists');
        return;
      }

      users.push({ username, password });
      localStorage.setItem('users', JSON.stringify(users));
      setError('');
      alert('Account created successfully! Please login.');
      setIsSignup(false);

      fetch("https://reqres.in/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "eve.holt@reqres.in",
          password: "pistol"
        })
      })
        .then(res => res.json())
        .then(data => {
          console.log("API Signup Response:", data);
        })
        .catch(err => console.error(err));

    } else {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find(user => user.username === username && user.password === password);
      
      if (user) {
        localStorage.setItem('currentUser', username);

        fetch("https://reqres.in/api/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: "eve.holt@reqres.in",
            password: "cityslicka"
          })
        })
          .then(res => res.json())
          .then(data => {
            console.log("API Login Response:", data);
          })
          .catch(err => console.error(err));

        onLogin();
      } else {
        setError('Invalid username or password');
      }
    }
  };

  const handleGoogleLogin = () => {
    localStorage.setItem('currentUser', 'demo@google.com');
    onLogin();
  };

  const handleForgotPassword = () => {
    setResetMessage('');
    if (!forgotUser) {
      setResetMessage('Please enter your username');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.username === forgotUser);

    if (user) {
      setResetMessage(`Your password is: ${user.password}`);
    } else {
      setResetMessage('Username not found');
    }
  };

  return (
    <div className="login-container animated-bg">
      <div className="login-card slide-in">
        <div className="login-logo">
          <div className="logo-icon">💰</div>
          <h1 className="login-title">Expense Tracker</h1>
        </div>
        <h2 className="login-subtitle">
          {isSignup ? 'Create Account' : 'Welcome Back'}
        </h2>

        {!showForgot ? (
          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <div className="input-wrapper">
                <span className="input-icon">👤</span>
                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="form-input icon-input"
                />
              </div>
            </div>

            <div className="form-group">
              <div className="input-wrapper">
                <span className="input-icon">🔒</span>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input icon-input"
                />
              </div>
            </div>

            {error && <div className="error-message shake">{error}</div>}

            <button type="submit" className="btn btn-primary login-btn">
              {isSignup ? 'Sign Up' : 'Login'}
            </button>
          </form>
        ) : (
          <div className="forgot-section">
            <input
              type="text"
              placeholder="Enter your username"
              value={forgotUser}
              onChange={(e) => setForgotUser(e.target.value)}
              className="form-input"
            />
            <button onClick={handleForgotPassword} className="btn btn-primary">
              Get Password
            </button>
            {resetMessage && <div className="info-message">{resetMessage}</div>}
          </div>
        )}

        {!isSignup && !showForgot && (
          <button
            type="button"
            onClick={() => setShowForgot(true)}
            className="link-button forgot-btn"
          >
            Forgot Password?
          </button>
        )}

        <div className="divider">
          <span>or</span>
        </div>

        <button onClick={handleGoogleLogin} className="btn btn-google google-btn">
          <span className="google-icon">🔍</span>
          Continue with Google
        </button>

        <div className="login-switch">
          <span>
            {isSignup ? 'Already have an account?' : "Don't have an account?"}
          </span>
          <button 
            type="button"
            onClick={() => { setIsSignup(!isSignup); setShowForgot(false); }}
            className="link-button"
          >
            {isSignup ? 'Login' : 'Sign Up'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
