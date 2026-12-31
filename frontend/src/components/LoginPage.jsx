
import { useState } from 'react';
import RegisterPage from './RegisterPage';

function LoginPage({ onLogin, isLoading, error }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showRegister, setShowRegister] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username.trim() || !password) {
      return;
    }

    onLogin(username.trim(), password);
  };

  if (showRegister) {
    return (
      <RegisterPage
        onBackToLogin={() => setShowRegister(false)}
      />
    );
  }

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>Student Management</h1>
        <p>Sign in to continue</p>

        {error && <div className="login-error">{error}</div>}

        <label>Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username"
          required
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          required
        />

        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Signing in...' : 'Sign In'}
        </button>

        <p>Don't have an account?</p>

        <button
          type="button"
          onClick={() => setShowRegister(true)}
        >
          Create Account
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
