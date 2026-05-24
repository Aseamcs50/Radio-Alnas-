import React, { useState, useEffect } from 'react';
import { getNews } from '../services/storage';
import NewsCard from '../components/News/NewsCard';

const categories = ['سياسية', 'ثقافية', 'رياضية', 'عسكرية'];

const NewsPage = () => {
  const [allNews, setAllNews] = useState([]);
  const [activeCategory, setActiveCategory] = useState('سياسية');

  useEffect(() => {
    setAllNews(getNews());
  }, []);

  const filteredNews = allNews.filter(news => news.category === activeCategory);

  return (
    <div>
      <div className="categories-tabs">
        {categories.map(cat => (
          <button key={cat} className={activeCategory === cat ? 'active' : ''} onClick={() => setActiveCategory(cat)}>
            {cat}
          </button>
        ))}
      </div>
      <div className="news-list">
        {filteredNews.length === 0 && <p>لا توجد أخبار</p>}
        {filteredNews.map(news => <NewsCard key={news.id} news={news} />)}
      </div>
    </div>
  );
};

export default NewsPage;