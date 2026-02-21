'use client'
import Breadcrumb from '@/components/Breadcrumb';
import Category from '@/components/Category';
import SimpleDetailsNewCard from '@/components/news/item/SimpleDetailsNewCard'; 
import RecentNews from '@/components/news/RecentNews';
import Search from '@/components/news/Search';
import { base_api_url } from '@/config/config';
import React, { useEffect, useState } from 'react';
import RelatedNews from '@/components/news/RelatedNews';
import { useParams } from 'next/navigation';

const Details = () => {
    const params = useParams();
    const { slug } = params;
    const [news, setNews] = useState(null);
    const [relatedNews, setRelatedNews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNews = async () => {
            // Check localStorage first
            try {
                const localNews = JSON.parse(localStorage.getItem('addedNews') || '[]');
                const localItem = localNews.find(n => n.slug === slug || n.id?.toString() === slug || n._id === slug);
                
                if (localItem) {
                    setNews(localItem);
                    // Get related news from same category
                    const related = localNews.filter(n => 
                        n.category === localItem.category && 
                        (n.slug !== slug && n.id?.toString() !== slug && n._id !== slug)
                    ).slice(0, 4);
                    setRelatedNews(related);
                    setLoading(false);
                    return;
                }
            } catch (error) {
                console.error('Error reading localStorage:', error);
            }

            // Fetch from API if not in localStorage
            try {
                const res = await fetch(`${base_api_url}/api/news/details/${slug}`);
                const data = await res.json();
                setNews(data.news);
                setRelatedNews(data.relatedNews || []);
            } catch (error) {
                console.error('Error fetching news:', error);
            }
            setLoading(false);
        };

        fetchNews();
    }, [slug]);

    if (loading) {
        return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
    }

    if (!news) {
        return <div className="flex justify-center items-center min-h-screen">News not found</div>;
    }

    return (
<div>
    <div className='bg-white shadow-sm py-4'>
        <div className='px-4 md:px-8 w-full'>
        <Breadcrumb one={news?.category} two={news?.title} />
        </div> 
    </div>

<div className='bg-slate-200 w-full'>
    <div className='px-4 md:px-8 w-full py-8'>
        <div className='flex flex-wrap'>
            <div className='w-full xl:w-8/12'>
            <div className='w-full pr-0 xl:pr-4'>

    <div className='flex flex-col gap-y-5 bg-white'>
        <img src={ news?.image } alt="" />
    <div className='flex flex-col gap-y-4 px-6 pb-6'>
        <h3 className='text-red-700 uppercase font-medium text-xl'>
            {news?.category}</h3>
        <h2 className='text-3xl text-gray-700 font-bold'>{news?.title}</h2>
        <div className='flex gap-x-2 text-xs font-normal text-slate-600'>
        <span className='font-bold'>{news?.date}</span>
        <span className='font-bold'>By {news?.author || news?.writerName}</span>
        </div>
    <div className='whitespace-pre-wrap'>
     {news?.content ? news.content : <div dangerouslySetInnerHTML={{ __html: news?.description || '' }} />}
    </div>

    </div>

    </div>

        
            </div> 
            </div>

        <div className='w-full xl:w-4/12'>
        <div className='w-full pl-0 xl:pl-4'>
            <div className='flex flex-col gap-y-8'>
                <Search/>
                <RecentNews/>
        <div className='p-4 bg-white'>
            <Category titleStyle={"text-gray-700 font-bold"} /> 
            </div> 
           </div> 
          </div> 
         </div> 
        </div> 

    <div className='pt-8'>
        <RelatedNews news={relatedNews} type="Related News" />

    </div>
    </div> 
</div>

    
</div>
    );
};

export default Details;