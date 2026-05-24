import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ user, logout }) => {
  return (
    <nav className="navbar">
      <div className="logo">راديو الناس</div>
      <ul>
        <li><Link to="/">الرئيسية</Link></li>
        <li><Link to="/news">الأخبار</Link></li>
        <li><Link to="/podcast">البودكاست</Link></li>
        <li><Link to="/about">من نحن</Link></li>
        {user && <li><Link to="/dashboard">لوحة التحرير</Link></li>}
        {user?.role === 'admin' && <li><Link to="/admin">إدارة المحررين</Link></li>}
        {!user ? (
          <>
            <li><Link to="/login">دخول</Link></li>
            <li><Link to="/register">تسجيل</Link></li>
          </>
        ) : (
          <li><button onClick={logout}>خروج</button></li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;