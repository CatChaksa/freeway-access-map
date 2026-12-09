import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch(`${API_URL}/api/places/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        navigate('/');
      } else {
        setError(data.message || 'Помилка входу');
      }
    } catch (err) {
      setError('Сервер недоступний');
    }
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <h2 className="login-title">Вхід для адміністратора</h2>
        
        {error && <p className="login-error">{error}</p>}
        
        <form onSubmit={handleLogin} className="login-form">
          <fieldset className="form-group">
            <label htmlFor="username">Логін:</label>
            <input 
              id="username"
              type="text" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              required 
            />
          </fieldset>
          
          <fieldset className="form-group">
            <label htmlFor="password">Пароль:</label>
            <input 
              id="password"
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </fieldset>
          
          <button type="submit" className="btn-accent">
            Увійти
          </button>
        </form>
      </section>
    </main>
  );
}

export default LoginPage;