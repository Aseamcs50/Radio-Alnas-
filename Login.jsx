import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(email, password)) navigate('/');
    else setError('بيانات الدخول غير صحيحة');
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', background: 'white', padding: 30, borderRadius: 24 }}>
      <h2>تسجيل الدخول</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="البريد" value={email} onChange={e => setEmail(e.target.value)} required />
        <input type="password" placeholder="كلمة المرور" value={password} onChange={e => setPassword(e.target.value)} required />
        <button type="submit">دخول</button>
      </form>
      <p>admin@radionas.com / admin123</p>
    </div>
  );
};

export default Login;