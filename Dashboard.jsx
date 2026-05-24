import React, { useState, useEffect } from 'react';
import { getNews, addNews, updateNews, deleteNews } from '../services/storage';
import { useAuth } from '../contexts/AuthContext';
import NewsForm from '../components/News/NewsForm';

const Dashboard = () => {
  const { isEditor } = useAuth();
  const [newsList, setNewsList] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = () => setNewsList(getNews());

  const handleSave = (newsData) => {
    if (editingId) {
      updateNews(editingId, newsData);
      setEditingId(null);
    } else {
      addNews(newsData);
    }
    loadNews();
  };

  const handleDelete = (id) => {
    if (window.confirm('حذف؟')) {
      deleteNews(id);
      loadNews();
    }
  };

  if (!isEditor()) return <p>غير مصرح</p>;

  const editingNews = editingId ? newsList.find(n => n.id === editingId) : null;

  return (
    <div className="dashboard">
      <h2>لوحة تحرير الأخبار</h2>
      <NewsForm onSave={handleSave} initialData={editingNews} />
      <h3>الأخبار المنشورة</h3>
      {newsList.map(news => (
        <div key={news.id} className="news-item-admin">
          <span>{news.title} - {news.category}</span>
          <div>
            <button onClick={() => setEditingId(news.id)}>تعديل</button>
            <button onClick={() => handleDelete(news.id)}>حذف</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;