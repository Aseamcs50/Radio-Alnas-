import React, { useState, useEffect } from 'react';

const categories = ['سياسية', 'ثقافية', 'رياضية', 'عسكرية'];

const NewsForm = ({ onSave, initialData }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('سياسية');
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setCategory(initialData.category);
      setContent(initialData.content);
      setImage(initialData.image || '');
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ title, category, content, image, date: new Date().toISOString() });
    setTitle('');
    setCategory('سياسية');
    setContent('');
    setImage('');
  };

  return (
    <form onSubmit={handleSubmit} className="news-form">
      <input type="text" placeholder="عنوان الخبر" value={title} onChange={e => setTitle(e.target.value)} required />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        {categories.map(c => <option key={c}>{c}</option>)}
      </select>
      <textarea rows="5" placeholder="نص المقال" value={content} onChange={e => setContent(e.target.value)} required />
      <input type="text" placeholder="رابط الصورة (URL)" value={image} onChange={e => setImage(e.target.value)} />
      <button type="submit">نشر الخبر</button>
    </form>
  );
};

export default NewsForm;