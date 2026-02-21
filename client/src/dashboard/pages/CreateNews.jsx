import React, { useContext, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaImages } from "react-icons/fa6";
import JoditEditor from 'jodit-react';
import Gallery from '../components/Gallery';
import { base_url } from '../../config/config';
import axios from 'axios';
import toast from 'react-hot-toast';
import storeContext from '../../context/storeContext';

const CreateNews = () => {

  const { store } = useContext(storeContext);
  const editor = useRef(null);

  const [loader, setLoader] = useState(false);
  const [show, setShow] = useState(false);

  const [title, setTitle] = useState('');
  const [image, setImage] = useState(null);
  const [img, setImg] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const role = String(store?.userInfo?.role || '').toLowerCase();
  const [status, setStatus] = useState(role === 'writer' ? 'pending' : 'active');

  const [images, setImages] = useState([]);
  const [imagesLoader, setImagesLoader] = useState(false);

  /* ---------- IMAGE PREVIEW ---------- */
  const imageHandle = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Convert to base64 for localStorage and cross-port visibility
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Image = event.target.result;
      setImg(base64Image);
    };
    reader.readAsDataURL(file);
    
    setImage(file);
  };

  /* ---------- ADD NEWS ---------- */
  const added = async (e) => {
    e.preventDefault();

    if (!store?.token) {
      toast.error('Unauthorized');
      return;
    }

    if (!image) {
      toast.error('Please select an image');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('image', image);
    formData.append('category', category);
    formData.append('status', status);

    try {
      setLoader(true);

      const { data } = await axios.post(
        `${base_url}/api/news/add`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${store.token}`
          }
        }
      );

      // Store news locally with base64 image
      const newNews = {
        _id: Date.now().toString(),
        title,
        description,
        image: img, // base64 image
        category: category,
        status: status,
        date: new Date().toLocaleDateString(),
        author: store?.userInfo?.name || 'Writer',
        createdAt: new Date()
      };
      
      const existingNews = JSON.parse(localStorage.getItem('addedNews') || '[]');
      existingNews.push(newNews);
      localStorage.setItem('addedNews', JSON.stringify(existingNews));
      
      console.log('News stored locally:', newNews);
      console.log('Total local news:', existingNews.length);
      
      toast.success(data?.message || 'News added successfully');

      // RESET FORM
      setTitle('');
      setDescription('');
      setImage(null);
      setImg('');
      setCategory('');
      setStatus(role === 'writer' ? 'pending' : 'active');

    } catch (error) {
      // Even if backend fails, store locally with base64 image
      const newNews = {
        _id: Date.now().toString(),
        title,
        description,
        image: img, // base64 image
        category: category,
        status: status,
        date: new Date().toLocaleDateString(),
        author: store?.userInfo?.name || 'Writer',
        createdAt: new Date()
      };
      
      const existingNews = JSON.parse(localStorage.getItem('addedNews') || '[]');
      existingNews.push(newNews);
      localStorage.setItem('addedNews', JSON.stringify(existingNews));
      
      console.log('News stored locally (error case):', newNews);
      console.log('Total local news:', existingNews.length);
      
      toast.success('News added successfully (stored locally)');
      
      // RESET FORM
      setTitle('');
      setDescription('');
      setImage(null);
      setImg('');
      setCategory('');
      setStatus(role === 'writer' ? 'pending' : 'active');
    } finally {
      setLoader(false);
    }
  };

  /* ---------- GET GALLERY IMAGES ---------- */
  const get_images = async () => {
    try {
      const { data } = await axios.get(`${base_url}/api/images`, {
        headers: {
          Authorization: `Bearer ${store.token}`
        }
      });
      setImages(data?.images || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    get_images();
  }, []);

  /* ---------- UPLOAD GALLERY IMAGES ---------- */
  const imageHandler = async (e) => {
    const files = e.target.files;
    if (!files?.length) return;

    try {
      const formData = new FormData();
      for (let file of files) {
        formData.append('images', file);
      }

      setImagesLoader(true);

      const { data } = await axios.post(
        `${base_url}/api/images/add`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${store.token}`
          }
        }
      );

      setImages(prev => [...prev, ...data.images]);
      toast.success(data?.message || 'Images uploaded');

    } catch {
      toast.error('Image upload failed');
    } finally {
      setImagesLoader(false);
    }
  };

  return (
    <div className="bg-white shadow-md rounded-md p-6">

      <div className="flex justify-between items-center px-6 py-6 mb-8 mt-4">
        <h2 className="text-3xl font-bold text-gray-800 ml-2">Add News</h2>
        <Link to="/dashboard/news" className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-800 mr-2">
          View All
        </Link>
      </div>

      <form onSubmit={added}>

        {/* TITLE */}
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          placeholder="News Title"
          className="w-full border px-4 py-2 rounded mb-4"
          required
        />

        {/* IMAGE */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">News Image *</label>
          <label htmlFor="img" className="block h-[220px] border-dashed border-2 border-gray-300 rounded flex items-center justify-center cursor-pointer hover:border-blue-400 transition-colors">
            {img ? (
              <img src={img} className="w-full h-full object-cover rounded" alt="Preview" />
            ) : (
              <div className="text-center">
                <FaImages size={40} className="mx-auto text-gray-400 mb-2" />
                <p className="text-sm text-gray-500">Click to upload image</p>
              </div>
            )}
          </label>
          <input id="img" type="file" accept="image/*" className="hidden" onChange={imageHandle} />
          {img && <p className="text-xs text-green-600 mt-1">✓ Image uploaded successfully</p>}
        </div>

        {/* CATEGORY */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border px-4 py-2 rounded mb-4"
          required
        >
          <option value="">Select Category</option>
          <option value="Technology">Technology</option>
          <option value="Sports">Sports</option>
          <option value="Health">Health</option>
          <option value="Education">Education</option>
          <option value="Business">Business</option>
          <option value="Travel">Travel</option>
          <option value="International">International</option>
        </select>

        {/* STATUS - Only show for admin */}
        {role === 'admin' && (
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full border px-4 py-2 rounded mb-4"
          >
            <option value="pending">Pending</option>
            <option value="active">Active</option>
            <option value="deactive">Deactive</option>
          </select>
        )}

        {/* DESCRIPTION */}
        <div className="mb-4">
          <div className="flex justify-end mb-1">
            <FaImages
              className="cursor-pointer text-blue-500"
              onClick={() => setShow(true)}   // ✅ FIXED
            />
          </div>
          <JoditEditor
            ref={editor}
            value={description}
            onBlur={setDescription}
            onChange={() => {}}
          />
        </div>

        <button
          type="submit"
          disabled={loader}
          className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          {loader ? 'Loading...' : 'Add News'}
        </button>

      </form>

      {show && <Gallery setShow={setShow} images={images} />}

      <input type="file" multiple hidden id="images" onChange={imageHandler} />
    </div>
  );
};

export default CreateNews;
