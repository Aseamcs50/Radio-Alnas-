import React from 'react';

const NewsCard = ({ news }) => {
  return (
    <div className="news-card">
      <img src={news.image || 'https://via.placeholder.com/140x140?text=News'} alt={news.title} />
      <div className="news-info">
        <h3>{news.title}</h3>
        <p>{news.content.substring(0, 120)}...</p>
        <span className="date">{new Date(news.date).toLocaleDateString('ar-EG')}</span>
      </div>
    </div>
  );
};

export default NewsCard;