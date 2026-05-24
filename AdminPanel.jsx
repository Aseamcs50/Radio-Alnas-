import React, { useState, useEffect } from 'react';
import { getUsers, addUser, deleteUser } from '../services/storage';
import { useAuth } from '../contexts/AuthContext';

const AdminPanel = () => {
  const { isAdmin } = useAuth();
  const [users, setUsers] = useState([]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  useEffect(() => {
    if (isAdmin()) loadUsers();
  }, [isAdmin]);

  const loadUsers = () => setUsers(getUsers());

  const handleAddEditor = (e) => {
    e.preventDefault();
    if (!email || !password || !name) return;
    addUser({ id: Date.now().toString(), email, password, name, role: 'editor' });
    setEmail(''); setPassword(''); setName('');
    loadUsers();
  };

  const handleDelete = (id) => {
    if (window.confirm('حذف المحرر؟')) {
      deleteUser(id);
      loadUsers();
    }
  };

  if (!isAdmin()) return <p>غير مصرح</p>;

  const editors = users.filter(u => u.role === 'editor');

  return (
    <div className="admin-panel">
      <h2>إدارة المحررين</h2>
      <form onSubmit={handleAddEditor} style={{ marginBottom: 30 }}>
        <input placeholder="الاسم" value={name} onChange={e => setName(e.target.value)} required />
        <input placeholder="البريد" value={email} onChange={e => setEmail(e.target.value)} required />
        <input type="password" placeholder="كلمة المرور" value={password} onChange={e => setPassword(e.target.value)} required />
        <button type="submit">إضافة محرر</button>
      </form>
      <h3>المحررون الحاليون</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {editors.map(editor => (
          <li key={editor.id} style={{ display: 'flex', justifyContent: 'space-between', padding: 8, borderBottom: '1px solid #ddd' }}>
            <span>{editor.name} ({editor.email})</span>
            <button onClick={() => handleDelete(editor.id)}>حذف</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminPanel;