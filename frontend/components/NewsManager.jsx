'use client'
import { useState, useEffect } from 'react';
import Link from 'next/link';

const NewsManager = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [localNews, setLocalNews] = useState([]);
  const [isDashboard, setIsDashboard] = useState(false);

  useEffect(() => {
    // Hide on dashboard (port 5173) or if path contains /dashboard
    setIsDashboard(
      window.location.port === '5173' || 
      window.location.pathname.includes('/dashboard')
    );
  }, []);

  useEffect(() => {
    // Load news count for button display
    try {
      const news = JSON.parse(localStorage.getItem('addedNews') || '[]');
      setLocalNews(news);
    } catch (error) {
      console.error('Error loading news:', error);
      setLocalNews([]);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      try {
        const news = JSON.parse(localStorage.getItem('addedNews') || '[]');
        setLocalNews(news);
      } catch (error) {
        console.error('Error loading news:', error);
        setLocalNews([]);
      }
    }
  }, [isOpen]);

  const deleteNews = (id) => {
    const updatedNews = localNews.filter(item => item.id !== id);
    localStorage.setItem('addedNews', JSON.stringify(updatedNews));
    setLocalNews(updatedNews);
  };

  const clearAllNews = () => {
    if (confirm('Are you sure you want to delete all local news?')) {
      localStorage.removeItem('addedNews');
      setLocalNews([]);
    }
  };

  if (isDashboard) return null;

  if (!isOpen) {
    return (
      <div className="fixed bottom-20 left-4 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full shadow-lg transition-colors duration-200 flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          Manage ({localNews.length})
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">
              Local News Manager ({localNews.length} items)
            </h2>
            <div className="flex gap-2">
              <Link
                href="http://localhost:5173/dashboard/news"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
                target="_blank"
              >
                View All
              </Link>
              {localNews.length > 0 && (
                <button
                  onClick={clearAllNews}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded text-sm"
                >
                  Clear All
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
          {localNews.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p>No local news found. Add some news to see them here.</p>
            </div>
          ) : (
            <div className="p-4 space-y-4">
              {localNews.map((item) => (
                <div key={item.id} className="border rounded-lg p-4 flex gap-4">
                  {item.image && (
                    <div className="flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-24 h-18 object-cover rounded"
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-gray-800 line-clamp-2">{item.title}</h3>
                      <button
                        onClick={() => deleteNews(item.id)}
                        className="text-red-500 hover:text-red-700 ml-2"
                        title="Delete news"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                    <div className="flex gap-4 text-sm text-gray-600 mb-2">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                        {item.category}
                      </span>
                      <span>{item.date}</span>
                      <span>By {item.author}</span>
                    </div>
                    <p className="text-gray-700 text-sm line-clamp-2">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsManager;