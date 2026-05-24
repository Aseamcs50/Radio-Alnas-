import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { addUser } from '../../services/storage';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.email === email)) {
      setError('البريد موجود مسبقاً');
      return;
    }
    addUser({ id: Date.now().toString(), email, password, name, role: 'editor' });
    login(email, password);
    navigate('/');
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', background: 'white', padding: 30, borderRadius: 24 }}>
      <h2>تسجيل محرر جديد</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="الاسم" value={name} onChange={e => setName(e.target.value)} required />
        <input type="email" placeholder="البريد" value={email} onChange={e => setEmail(e.target.value)} required />
        <input type="password" placeholder="كلمة المرور" value={password} onChange={e => setPassword(e.target.value)} required />
        <button type="submit">تسجيل</button>
      </form>
    </div>
  );
};

export default Register;