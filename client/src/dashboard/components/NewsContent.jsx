import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaEye, FaEdit, FaTrashAlt } from "react-icons/fa";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import storeContext from '../../context/storeContext';
import { base_url } from '../../config/config';
import axios from 'axios';
import { convert } from 'html-to-text';
import { toast } from 'react-hot-toast';

const NewsContent = ({ searchQuery }) => {

  const { store } = useContext(storeContext);
  const role = String(store?.userInfo?.role || '').toLowerCase();

  const [news, setNews] = useState([]);
  const [allNews, setAllNews] = useState([]);

  const [perPage, setPerPage] = useState(5);
  const [page, setPage] = useState(1);

  const pages = Math.ceil(news.length / perPage);

  /* ================= FETCH NEWS ================= */
  const getNews = async () => {
    // Always load local news first
    const localNews = JSON.parse(localStorage.getItem('addedNews') || '[]');
    console.log('Loading local news:', localNews);
    console.log('Local news count:', localNews.length);
    
    try {
      const token = store.token || localStorage.getItem('token') || localStorage.getItem('newsToken')
      const { data } = await axios.get(`${base_url}/api/news`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      // Combine API news with local news
      const apiNews = data.news || [];
      const allNews = [...localNews, ...apiNews];
      setAllNews(allNews);
      setNews(allNews);
    } catch (err) {
      console.log(err);
      
      // Use only local news if API fails
      setAllNews(localNews);
      setNews(localNews);
    }
  };

  useEffect(() => {
    getNews();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = allNews.filter(n =>
        n.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setNews(filtered);
      setPage(1);
    } else {
      setNews(allNews);
      setPage(1);
    }
  }, [allNews, searchQuery]);

  /* ================= SEARCH ================= */
  const searchNews = (e) => {
    const value = e.target.value.toLowerCase();
    const filtered = allNews.filter(n =>
      n.title.toLowerCase().includes(value)
    );
    setNews(filtered);
    setPage(1);
  };

  /* ================= STATUS FILTER ================= */
  const filterStatus = (e) => {
    const value = e.target.value;
    if (!value) {
      setNews(allNews);
    } else {
      setNews(allNews.filter(n => n.status === value));
    }
    setPage(1);
  };

  /* ================= DELETE (ADMIN ONLY) ================= */
  const deleteNews = async (id) => {
    if (!window.confirm('Delete this news?')) return;
    
    // Check if it's local news first
    const localNews = JSON.parse(localStorage.getItem('addedNews') || '[]');
    const isLocalNews = localNews.some(n => n._id === id);
    
    if (isLocalNews) {
      // Delete from localStorage
      const updatedLocalNews = localNews.filter(n => n._id !== id);
      localStorage.setItem('addedNews', JSON.stringify(updatedLocalNews));
      toast.success('News deleted successfully');
      getNews();
      return;
    }
    
    // Delete from API
    try {
      const token = store.token || localStorage.getItem('token') || localStorage.getItem('newsToken')
      const { data } = await axios.delete(
        `${base_url}/api/news/delete/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(data.message);
      getNews();
    } catch (err) {
      toast.error('Failed to delete news');
    }
  };

  /* ================= UPDATE STATUS ================= */
  const updateStatus = async (status, id) => {
    // Check if it's local news first
    const localNews = JSON.parse(localStorage.getItem('addedNews') || '[]');
    const isLocalNews = localNews.some(n => n._id === id);
    
    if (isLocalNews) {
      // Update local news status
      const updatedLocalNews = localNews.map(n => 
        n._id === id ? { ...n, status } : n
      );
      localStorage.setItem('addedNews', JSON.stringify(updatedLocalNews));
      toast.success('Status updated successfully');
      getNews();
      return;
    }
    
    // Update API news status
    try {
      const token = store.token || localStorage.getItem('token') || localStorage.getItem('newsToken')
      const { data } = await axios.put(
        `${base_url}/api/news/status-update/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(data.message);
      getNews();
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  /* ================= PAGINATION ================= */
  const start = (page - 1) * perPage;
  const visibleNews = news.slice(start, start + perPage);

  return (
    <div className="bg-gray-50 p-6">

      {/* FILTERS */}
      <div className="flex gap-4">
        <select onChange={filterStatus} className="px-4 py-2 border rounded">
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="active">Active</option>
          <option value="deactive">Deactive</option>
        </select>

        <input
          onChange={searchNews}
          placeholder="Search news"
          className="flex-1 px-4 py-2 border rounded"
        />
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">No</th>
              <th className="p-3">Title</th>
              <th className="p-3">Image</th>
              <th className="p-3">Description</th>
              <th className="p-3">Author</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {visibleNews.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center py-6 text-gray-500">
                  No news found. Click <b>Create News</b> to add one.
                </td>
              </tr>
            )}

            {visibleNews.map((n, i) => (
              <tr key={n._id} className="border-t">
                <td className="p-3">{start + i + 1}</td>
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    {i === 0 && <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">LATEST</span>}
                    <span className={i === 0 ? 'font-bold text-blue-600' : ''}>{n.title}</span>
                  </div>
                </td>
                <td className="p-3">
                  <img 
                    src={n.image || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRTVFN0VCIi8+CjxwYXRoIGQ9Ik0xNiAxNkwyNCAxNkwyNCAyNEwxNiAyNFoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+'} 
                    className={`rounded-lg object-cover shadow-md ${i === 0 ? 'w-24 h-20 border-2 border-blue-500' : 'w-16 h-12'}`}
                    onError={(e) => e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRTVFN0VCIi8+CjxwYXRoIGQ9Ik0xNiAxNkwyNCAxNkwyNCAyNEwxNiAyNFoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc='} 
                  />
                </td>
                <td className="p-3">
                  {convert(n.description).slice(0, 40)}...
                </td>
                <td className="p-3">{n.author || 'Unknown'}</td>

                {/* STATUS */}
                <td className="p-3">
                  {role === 'admin' ? (
                    <select
                      value={n.status}
                      onChange={(e) => updateStatus(e.target.value, n._id)}
                      className="border px-2 py-1 rounded text-sm"
                    >
                      <option value="pending">Pending</option>
                      <option value="active">Active</option>
                      <option value="deactive">Deactive</option>
                    </select>
                  ) : (
                    <span>{n.status}</span>
                  )}
                </td>

                {/* ACTION */}
                <td className="p-3 flex gap-2">
                  <FaEye className="cursor-pointer" />
                  
                  {(role === 'admin' || role === 'writer') && (
                    <>
                      <Link to={`/dashboard/news/edit/${n._id}`}>
                        <FaEdit className="cursor-pointer" />
                      </Link>
                      <FaTrashAlt
                        onClick={() => deleteNews(n._id)}
                        className="cursor-pointer text-red-600"
                      />
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-between items-center mt-4">
        <select
          value={perPage}
          onChange={e => {
            setPerPage(+e.target.value);
            setPage(1);
          }}
          className="border px-3 py-1"
        >
          {[5, 10, 15, 20].map(n => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>

        <div className="flex gap-2 items-center">
          <IoIosArrowBack
            onClick={() => page > 1 && setPage(page - 1)}
            className="cursor-pointer"
          />
          <span>{page} / {pages || 1}</span>
          <IoIosArrowForward
            onClick={() => page < pages && setPage(page + 1)}
            className="cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

export default NewsContent;
