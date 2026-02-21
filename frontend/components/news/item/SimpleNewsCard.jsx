import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { base_api_url } from '@/config/config';
 
const SimpleNewsCard = ({item,type}) => {
    const isBase64 = item?.image?.startsWith('data:');
    const imageUrl = item?.image ? (isBase64 ? item.image : (item.image.startsWith('http') ? item.image : `${base_api_url}${item.image}`)) : null;
    
    return (
<div className='group relative'>
    <div className='overflow-hidden'>
        <div className={`${type ? 'h-[270px] sm:h-[470px]' : 'h-[228px]'} w-full group-hover:scale-[1.1] transition-all duration-[1s] relative`}>
            {item?.image ? (
                isBase64 ? (
                    <img 
                        className='object-cover w-full h-full' 
                        src={imageUrl} 
                        alt={item.title || 'news'} 
                    />
                ) : (
                    <Image 
                        className='object-cover' 
                        fill 
                        src={imageUrl} 
                        alt={item.title || 'news'} 
                        sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                        }}
                    />
                )
            ) : (
                <div className='w-full h-full bg-gray-200 flex items-center justify-center'>
                    <div className='text-center text-gray-500'>
                        <svg className='w-16 h-16 mx-auto mb-2' fill='currentColor' viewBox='0 0 20 20'>
                            <path fillRule='evenodd' d='M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z' clipRule='evenodd' />
                        </svg>
                        <p className='text-sm'>No Image</p>
                    </div>
                </div>
            )}
        </div> 
    </div>

    <div className='w-full h-full block absolute left-0 top-0 invisible group-hover:visible bg-white cursor-pointer opacity-5 transition-all duration-300'>
    </div>
    <div className='left-5 absolute bottom-4 flex justify-start items-start flex-col text-white font-semibold gap-y-2'>
        <div className='px-[6px] py-[2px] rounded-md text-[13px] bg-[#c80000]'>
        {item.category}
        </div> 
        <Link href={`/news/${item.slug}`} className='text-xl'>
        {item.title}</Link>
        <div className='flex gap-x-2 text-sm font-medium'>
        <span>{item.date}</span>
        <span>By {item.author || item.writerName || 'Writer'}</span>
        </div>

    </div>
    
</div>
    );
};

export default SimpleNewsCard;