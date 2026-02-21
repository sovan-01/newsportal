import React from 'react';

const UserHome = () => {
    return (
        <div className='min-h-screen bg-gray-50'>
            {/* Header */}
            <header className='bg-white shadow-sm border-b'>
                <div className='max-w-7xl mx-auto px-4 py-4 flex justify-between items-center'>
                    <img className='w-32' src="https://i.ibb.co.com/WcB36Jq/mainlogo.png" alt="logo" />
                    <nav className='flex space-x-6'>
                        <a href="#" className='text-gray-600 hover:text-blue-600'>Home</a>
                        <a href="#" className='text-gray-600 hover:text-blue-600'>News</a>
                        <a href="#" className='text-gray-600 hover:text-blue-600'>Categories</a>
                        <a href="#" className='text-gray-600 hover:text-blue-600'>About</a>
                    </nav>
                    <button className='bg-blue-600 text-white px-4 py-2 rounded-md'>Logout</button>
                </div>
            </header>

            {/* Hero Section */}
            <section className='bg-blue-600 text-white py-16'>
                <div className='max-w-7xl mx-auto px-4 text-center'>
                    <h1 className='text-4xl font-bold mb-4'>Welcome to News Portal</h1>
                    <p className='text-xl'>Stay updated with the latest news and stories</p>
                </div>
            </section>

            {/* Featured News */}
            <section className='max-w-7xl mx-auto px-4 py-12'>
                <h2 className='text-3xl font-bold mb-8'>Featured News</h2>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {[1,2,3,4,5,6].map((item) => (
                        <div key={item} className='bg-white rounded-lg shadow-md overflow-hidden'>
                            <div className='h-48 bg-gray-200'></div>
                            <div className='p-6'>
                                <span className='text-blue-600 text-sm font-medium'>Technology</span>
                                <h3 className='text-xl font-semibold mt-2 mb-3'>Sample News Title {item}</h3>
                                <p className='text-gray-600 mb-4'>Brief description of the news article goes here...</p>
                                <div className='flex justify-between items-center text-sm text-gray-500'>
                                    <span>Dec 15, 2024</span>
                                    <button className='text-blue-600 hover:text-blue-800'>Read More</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Categories */}
            <section className='bg-white py-12'>
                <div className='max-w-7xl mx-auto px-4'>
                    <h2 className='text-3xl font-bold mb-8 text-center'>Browse by Category</h2>
                    <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4'>
                        {['Technology', 'Sports', 'Health', 'Business', 'Travel', 'Education', 'International'].map((category) => (
                            <div key={category} className='bg-gray-100 p-4 rounded-lg text-center hover:bg-blue-50 cursor-pointer'>
                                <h3 className='font-medium'>{category}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className='bg-gray-800 text-white py-8'>
                <div className='max-w-7xl mx-auto px-4 text-center'>
                    <p>&copy; 2024 News Portal. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default UserHome;