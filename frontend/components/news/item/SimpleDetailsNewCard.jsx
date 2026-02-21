import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { base_api_url } from '@/config/config';
const { convert } = require('html-to-text')

const SimpleDetailsNewCard = ({news,type}) => {
    const isBase64 = news?.image?.startsWith('data:');
    const imageUrl = news?.image ? (isBase64 ? news.image : (news.image.startsWith('http') ? news.image : `${base_api_url}${news.image}`)) : null;
    
    return (
 
<div className='bg-white shadow'>
    <div className='group relative overflow-hidden'>
        <div className="w-full h-[250px] group-hover:scale-[1.1] transition-all duration-[1s] relative">
        {news?.image ? (
            isBase64 ? (
                <img 
                    className='object-cover w-full h-full' 
                    src={imageUrl} 
                    alt={news.title || 'news'}
                    onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                    }}
                />
            ) : (
                <Image 
                    className='object-cover' 
                    fill 
                    src={imageUrl} 
                    alt={news.title || 'news'} 
                    sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
                    onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                    }}
                />
            )
        ) : null}
        <div className='w-full h-full bg-gray-200 flex items-center justify-center text-gray-500' style={{display: news?.image ? 'none' : 'flex'}}>
            <div className='text-center'>
                <svg className='w-12 h-12 mx-auto mb-2' fill='currentColor' viewBox='0 0 20 20'>
                    <path fillRule='evenodd' d='M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z' clipRule='evenodd' />
                </svg>
                <p className='text-sm'>No Image</p>
            </div>
        </div>
        </div>

        <div className='w-full h-full block absolute left-0 top-0 invisible group-hover:visible bg-white cursor-pointer opacity-5 transition-all duration-300' style={{display: news?.image ? 'block' : 'none'}}>
        </div>

      <div className='left-5 absolute bottom-4 flex justify-start items-start flex-col text-white font-semibold gap-y-2'>
        <div className='px-[6px] py-[2px] rounded-md text-[13px] bg-[#c80000]'>
       {news?.category}
        </div> 
    </div> 
    </div>

    <div className='p-5'>
    <Link href={`/news/${news?.slug}`} className='text-[15px] font-semibold text-[#333333] hover:text-[#c80000]'>
    {news?.title}</Link>
        <div className='flex gap-x-2 text-xs font-normal text-slate-600'>
        <span className='font-semibold'>{news?.date}</span>
        <span className='font-semibold'>By {news?.author || news?.writerName || 'Writer'}</span>
        </div> 
        { type === 'details_news' && 
        <p className='text-sm text-slate-600 pt-3'>
            {
                convert(news?.description).slice(0,300)
            }
        </p>  } 
    </div>
    
    
</div>
    );
};

export default SimpleDetailsNewCard;