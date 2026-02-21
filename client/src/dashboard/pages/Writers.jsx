import React, { useContext, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaEye } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import { FaTrashAlt } from "react-icons/fa";
import profile from '../../assets/profile.png'
import { base_url } from '../../config/config';
import axios from 'axios'
import storeContext from '../../context/storeContext';
import toast from 'react-hot-toast';

const Writers = () => {

    const { store } = useContext(storeContext)
    const [writers, setWriters] = useState([])
    const [loading, setLoading] = useState(false);
    
    // Only admin can access writers management
    const userRole = String(store?.userInfo?.role || '').toLowerCase();
    if (userRole !== 'admin') {
        return (
            <div className='h-full flex items-center justify-center'>
                <div className='text-center'>
                    <h2 className='text-2xl font-semibold text-gray-800 mb-4'>Access Denied</h2>
                    <p className='text-gray-600'>Only administrators can manage writers.</p>
                    <p className='text-sm text-gray-500 mt-2'>Current role: {store?.userInfo?.role || 'none'}</p>
                </div>
            </div>
        );
    }

    const get_writers = async () => {
        try {
            console.log('Fetching writers from MongoDB...');
            const token = store.token || localStorage.getItem('token') || localStorage.getItem('newsToken')
            console.log('Using token:', token ? 'Token exists' : 'No token found');
            
            const { data } = await axios.get(`${base_url}/api/news/writers`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            console.log('MongoDB response:', data);
            setWriters(data.writers || []);
        } catch (error) {
            console.log('Error fetching writers:', error.response?.data || error.message);
            if (error.response?.status === 401) {
                toast.error('Authentication failed. Please login again.');
            } else {
                toast.error('Failed to fetch writers: ' + (error.response?.data?.message || error.message));
            }
            setWriters([]);
        }
    }

    useEffect(() => {
        get_writers()
    },[])

    const handleDeleteWriter = async (id) => {
        if (!window.confirm('Are your sure to delete writer?'))
            return;
        setLoading(true);
        
        try {
            const token = store.token || localStorage.getItem('token') || localStorage.getItem('newsToken')
            await axios.delete(`${base_url}/api/delete/writer/${id}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            toast.success('Writer deleted Successfully');
            get_writers();
        } catch (error) {
            console.log('Delete error:', error);
            toast.error('Failed to delete writer');
        } finally {
            setLoading(false);
        }
    }

    return (
<div className='h-full'>
    <div className='flex justify-between items-center px-6 py-6 mb-8 mt-4'>
        <h2 className='text-3xl font-bold text-gray-800 ml-2'>Writers</h2>
        <Link to='/dashboard/writer/add' className='px-6 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-800 transition duration-300 mr-2'>
            Add Writer
        </Link>
    </div>

    <div className='bg-white rounded-lg shadow-md overflow-x-auto'>
    <table className='w-full table-auto bg-white shadow-lg rounded-lg overflow-hidden'>
    <thead className='bg-gray-100 text-gray-700 uppercase text-sm'>
        <tr>
            <th className='py-4 px-6 text-left'>No</th>
            <th className='py-4 px-6 text-left'>Name</th>
            <th className='py-4 px-6 text-left'>Category</th>
            <th className='py-4 px-6 text-left'>Role</th>
            <th className='py-4 px-6 text-left'>Image</th>
            <th className='py-4 px-6 text-left'>Email</th> 
            <th className='py-4 px-6 text-left'>Action</th>
        </tr> 
    </thead>
    <tbody className='text-gray-600'>
        {
        writers.length > 0 ? writers.map((item,index) => (
            <tr key={index} className='border-t'>
                <td className='py-4 px-6'>{index + 1}</td>
                <td className='py-4 px-6'>{item.name}</td>
                <td className='py-4 px-6'>{item.category}</td>
                <td className='py-4 px-6'>{item.role}</td>
                <td className='py-4 px-6'>
                    <img className='w-10 h-10 rounded-full object-cover' src={profile} alt="profile" />
                </td>
                <td className='py-4 px-6'>{item.email}</td> 
                <td className='py-4 px-6'>
                    <div className='flex gap-3 text-gray-500'> 
                        <Link to={`/dashboard/writer/edit/${item._id}`} className='p-2 bg-yellow-500 text-white rounded hover:bg-yellow-800'>
                            <FaEdit />
                        </Link> 
                        <button onClick={() => handleDeleteWriter(item._id)} className='p-2 bg-red-500 text-white rounded hover:bg-red-800'>
                            <FaTrashAlt />
                        </button> 
                    </div>
                </td>
            </tr>
        )) : (
            <tr>
                <td colSpan='7' className='py-8 text-center text-gray-500'>
                    No writers found
                </td>
            </tr>
        )
        }
    </tbody>
</table> 

    </div>
    
</div>
    );
};

export default Writers;
