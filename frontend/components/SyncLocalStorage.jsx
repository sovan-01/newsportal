'use client'
import { useEffect } from 'react';

const SyncLocalStorage = () => {
  useEffect(() => {
    // Check if we're on the frontend and try to load from admin
    const syncFromAdmin = () => {
      try {
        // This won't work across ports, but we can use a workaround
        console.log('Checking localStorage for news...');
        const news = localStorage.getItem('addedNews');
        if (news) {
          console.log('Found news in localStorage:', JSON.parse(news).length, 'items');
        } else {
          console.log('No news found in localStorage');
        }
      } catch (error) {
        console.error('Error syncing:', error);
      }
    };

    syncFromAdmin();
  }, []);

  return null;
};

export default SyncLocalStorage;