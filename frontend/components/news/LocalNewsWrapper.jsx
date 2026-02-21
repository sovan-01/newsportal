'use client'
import { useEffect, useState } from 'react';
import SimpleNewsCard from './item/SimpleNewsCard';
import DetailsNewsRow from './DetailsNewsRow';
import DetailsNews from './DetailsNews';
import DetailsNewsCol from './DetailsNewsCol';

const LocalNewsWrapper = ({ category, apiNews = [], type = 'simple' }) => {
  const [mergedNews, setMergedNews] = useState(apiNews);

  useEffect(() => {
    // Get local news
    const localNews = JSON.parse(localStorage.getItem('addedNews') || '[]');
    console.log('LocalNewsWrapper - All local news:', localNews);
    console.log('LocalNewsWrapper - Looking for category:', category);
    
    // Filter local news by category
    const categoryLocalNews = localNews.filter(item => item.category === category);
    console.log('LocalNewsWrapper - Filtered news for', category, ':', categoryLocalNews);
    
    // Merge local news with API news (local news first)
    const merged = [...categoryLocalNews, ...apiNews];
    console.log('LocalNewsWrapper - Merged news:', merged);
    
    setMergedNews(merged);
  }, [category, apiNews]);

  // Render based on type
  if (type === 'featured') {
    const featuredNews = mergedNews[0];
    if (!featuredNews) return <div>No news available</div>;
    return (
      <div className="relative bg-white rounded-lg shadow-lg overflow-hidden">
        <img 
          src={featuredNews.image || '/api/placeholder/600/400'} 
          alt={featuredNews.title}
          className="w-full h-80 object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
          <h3 className="text-white text-xl font-bold mb-2">{featuredNews.title}</h3>
          <p className="text-gray-200 text-sm">
            {featuredNews.date} • By {featuredNews.author}
          </p>
        </div>
      </div>
    );
  }
  
  if (type === 'cards') {
    return (
      <div className="space-y-4">
        {mergedNews.slice(0, 2).map((item, i) => (
          <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
            <span className="inline-block bg-red-500 text-white px-2 py-1 text-xs font-bold m-3 rounded">
              {category.toUpperCase()}
            </span>
            <img 
              src={item.image || '/api/placeholder/300/200'} 
              alt={item.title}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-gray-800 mb-2 line-clamp-2">{item.title}</h3>
              <p className="text-gray-500 text-sm">
                {item.date} • By {item.author}
              </p>
            </div>
          </div>
        ))}
      </div>
    );
  }
  
  if (type === 'sidebar') {
    return (
      <div className="space-y-3">
        {mergedNews.slice(0, 3).map((item, i) => (
          <div key={i} className="flex space-x-3">
            <img 
              src={item.image || '/api/placeholder/80/60'} 
              alt={item.title}
              className="w-16 h-12 object-cover rounded"
            />
            <div className="flex-1">
              <h4 className="text-sm font-medium text-gray-800 line-clamp-2 mb-1">
                {item.title}
              </h4>
              <p className="text-xs text-gray-500">{item.date}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'details_news_row') {
    return <DetailsNewsRow category={category} type="details_news" news={mergedNews} />;
  }
  
  if (type === 'details_news') {
    return <DetailsNews category={category} news={mergedNews} />;
  }
  
  if (type === 'details_news_col') {
    return <DetailsNewsCol category={category} news={mergedNews} />;
  }

  // Default rendering for simple news cards
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-[14px]">
      {mergedNews.slice(0, 4).map((item, i) => {
        console.log('Rendering news item:', item.title, 'Image:', item.image ? 'Has image' : 'No image');
        return <SimpleNewsCard item={item} key={i} />;
      })}
    </div>
  );
};

export default LocalNewsWrapper;