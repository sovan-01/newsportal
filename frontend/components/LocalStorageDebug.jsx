'use client'
import { useEffect, useState } from 'react';

const LocalStorageDebug = () => {
  const [localNews, setLocalNews] = useState([]);

  useEffect(() => {
    const news = JSON.parse(localStorage.getItem('addedNews') || '[]');
    setLocalNews(news);
    console.log('LocalStorage Debug - All news:', news);
  }, []);

  return (
    <div className="bg-yellow-100 p-4 m-4 rounded">
      <h3 className="font-bold mb-2">LocalStorage Debug ({localNews.length} items)</h3>
      {localNews.map((item, i) => (
        <div key={i} className="border-b py-2">
          <p><strong>Title:</strong> {item.title}</p>
          <p><strong>Category:</strong> {item.category}</p>
          <p><strong>Has Image:</strong> {item.image ? 'Yes' : 'No'}</p>
          <p><strong>Author:</strong> {item.author}</p>
        </div>
      ))}
    </div>
  );
};

export default LocalStorageDebug;