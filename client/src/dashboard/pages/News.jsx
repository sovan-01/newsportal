import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import NewsContent from '../components/NewsContent';
import storeContext from './../../context/storeContext';

const News = () => {

  const { store } = useContext(storeContext);

  // ✅ normalize role safely
  const role = String(store?.userInfo?.role || '').toLowerCase();

  // Get search param from URL
  const searchParams = new URLSearchParams(window.location.search);
  const searchQuery = searchParams.get('search');



  return (
    <div className="bg-white rounded-md p-4">

      {/* HEADER */}
      <div className="flex justify-between items-center px-6 py-6 mb-8 mt-4">
        <h2 className="text-3xl font-bold text-gray-800 ml-2">News</h2>

        {/* ✅ Admin and Writer can create news */}
        {(role === 'admin' || role === 'writer') && (
          <Link
            to="/dashboard/news/create"
            className="px-6 py-3 bg-blue-500 rounded-lg text-white hover:bg-blue-800 mr-2"
          >
            + Create News
          </Link>
        )}
      </div>

      {/* CONTENT */}
      <NewsContent searchQuery={searchQuery} />

    </div>
  );
};

export default News;
