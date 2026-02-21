import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { base_api_url } from '@/config/config';

const NewsCard = ({item}) => {
    const isBase64 = item?.image?.startsWith('data:');
    const imageUrl = item?.image ? (isBase64 ? item.image : (item.image.startsWith('http') ? item.image : `${base_api_url}${item.image}`)) : null;
    
    return (
<div className='bg-[#e5effe] shadow-md rounded-md flex p-4 hover:shadow-md transition-shadow duration-300'>
    <div className='relative flex-shrink-0 overflow-hidden rounded-md group'>
        <div className='group-hover:scale-110 transform transition-transform duration-700 w-[100px] md:w-[160px] h-[93px] lg:w-[100px] relative'>
            {item?.image ? (
                isBase64 ? (
                    <img 
                        className='object-cover rounded-md w-full h-full' 
                        src={imageUrl} 
                        alt={item.title || 'news'}
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                        }}
                    />
                ) : (
                    <Image
                        fill
                        className='object-cover rounded-md'
                        src={imageUrl} 
                        alt={item.title || 'news'}
                        sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                        }}
                    />
                )
            ) : null}
            <div className='w-full h-full bg-gray-200 rounded-md items-center justify-center text-gray-500 text-xs' style={{display: item?.image ? 'none' : 'flex'}}>
                No Image
            </div>
        
            <div className='absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md' style={{display: item?.image ? 'block' : 'none'}}> 
            </div> 
        </div>  
    </div> 

    <div className='flex flex-col justify-between pl-4 w-full'>
            <Link href={`/news/category/${item?.category}`} className='text-xs font-semibold text-blue-600 hover:underline'>
            { item?.category }
            </Link>

            <Link href={`/news/${item?.slug}`} className='text-base font-semibold text-gray-800 hover:text-blue-600 transition-colors duration-300'>
            { item?.title }
            </Link> 
            <div className='flex gap-x-3 text-xs text-gray-500'>
                <span className='font-semibold'> { item?.date }</span>
                <span className='font-semibold'>By { item?.author || item?.writerName || 'Writer' }</span>
            </div>
      </div>    


</div>
    );
};

export default NewsCard;