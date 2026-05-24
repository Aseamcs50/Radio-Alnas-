import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getNews } from '../services/storage';

const Home = () => {
  const [latestNews, setLatestNews] = useState([]);

  useEffect(() => {
    // جلب آخر 3 أخبار لعرضها في الصفحة الرئيسية
    const allNews = getNews();
    const sorted = [...allNews].sort((a, b) => new Date(b.date) - new Date(a.date));
    setLatestNews(sorted.slice(0, 3));
  }, []);

  return (
    <div className="home-container">
      {/* القسم العلوي مع تردد الراديو وشعار البث المباشر */}
      <div className="hero-section">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="radio-title">📻 راديو الناس</h1>
            <p className="radio-frequency">104.3 FM</p>
            <p className="radio-slogan">شبكة كوش لاند - راديو وأخبار</p>
            <div className="live-badge">
              <span className="live-dot"></span>
              <span>البث المباشر سيبدأ قريباً</span>
            </div>
            <button className="notify-btn">🔔 أبلغني عند التشغيل</button>
          </div>
        </div>
      </div>

      {/* قسم أحدث الأخبار */}
      <div className="latest-news-section">
        <div className="container">
          <h2 className="section-title">📰 أحدث الأخبار</h2>
          <div className="news-grid">
            {latestNews.length === 0 ? (
              <p>لا توجد أخبار حالياً</p>
            ) : (
              latestNews.map(news => (
                <div key={news.id} className="news-card-horizontal">
                  <img 
                    src={news.image || 'https://via.placeholder.com/120x120?text=News'} 
                    alt={news.title}
                    className="news-img"
                  />
                  <div className="news-info">
                    <h3>{news.title}</h3>
                    <p>{news.content.substring(0, 80)}...</p>
                    <div className="news-meta">
                      <span className="category">{news.category}</span>
                      <span className="date">{new Date(news.date).toLocaleDateString('ar-EG')}</span>
                    </div>
                    <Link to={`/news`} className="read-more">اقرأ المزيد →</Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* قسم البودكاست المميز */}
      <div className="featured-podcast">
        <div className="container">
          <h2 className="section-title">🎙️ بودكاست مميز</h2>
          <div className="podcast-feature">
            <div className="podcast-icon">🎧</div>
            <div className="podcast-info">
              <h3>قريباً.. حلقات بودكاست حصرية</h3>
              <p>استمع إلى محتوى صوتي متنوع عن السودان، الثقافة، الرياضة، والمزيد.</p>
              <button className="podcast-btn" onClick={() => window.location.href = '/podcast'}>
                استكشف البودكاست
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;