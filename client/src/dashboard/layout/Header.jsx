import React, { useContext, useState } from 'react';
import { HiMenuAlt3 } from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';
import profile from '../../assets/profile.png'
import storeContext from '../../context/storeContext';

const Header = ({ setSidebarOpen }) => {
    const { store } = useContext(storeContext)
    const navigate = useNavigate()
    const [searchTerm, setSearchTerm] = useState('')

    const handleSearch = (e) => {
        e.preventDefault()
        if (searchTerm.trim()) {
            navigate(`/dashboard/news?search=${encodeURIComponent(searchTerm)}`)
        }
    }

    return (
<div className='fixed w-full lg:w-[calc(100vw-250px)] lg:left-[250px] top-0 z-40'>
    <div className='w-full h-[70px] flex justify-between items-center p-4 bg-slate-600'>
        <div className='flex items-center gap-4'>
            <button 
                onClick={() => setSidebarOpen(true)}
                className='lg:hidden p-2 rounded-md hover:bg-gray-200'
            >
                <HiMenuAlt3 className='text-xl' />
            </button>
            <form onSubmit={handleSearch} className='flex'>
                <input
                    type="text"
                    placeholder='Search news...'
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className='px-3 py-2 rounded-l-md outline-0 border border-gray-300 focus:border-blue-500 h-10 w-32 sm:w-64'
                />
                <button
                    type='submit'
                    className='px-3 py-2 bg-blue-500 text-white rounded-r-md hover:bg-blue-600 h-10'
                >
                    Search
                </button>
            </form>
        </div>

        <div className='flex gap-x-2'>
            <div className='hidden sm:flex flex-col justify-center items-end'>
                <span className='font-bold text-sm'>{store?.userInfo?.name || store?.userInfo?.email || 'User'}</span>
                <span className='font-semibold text-xs capitalize'>{store?.userInfo?.role || 'User'}</span>
            </div>
            <img className='w-10 h-10 rounded-full border-2 border-blue-500' src={profile} alt="" />
        </div>
    </div>
</div>
    );
};

export default Header;
