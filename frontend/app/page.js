import HeadLines from "@/components/HeadLines";
import DetailsNews from "@/components/news/DetailsNews";
import DetailsNewsCol from "@/components/news/DetailsNewsCol";
import DetailsNewsRow from "@/components/news/DetailsNewsRow";
import NewsCard from "@/components/news/item/NewsCard";
import SimpleNewsCard from "@/components/news/item/SimpleNewsCard";
import LatestNews from "@/components/news/LatestNews";
import PopularNews from "@/components/news/PopularNews";
import RecentNews from "@/components/news/RecentNews";
import LocalNewsWrapper from "@/components/news/LocalNewsWrapper";
import AddNewsForm from "@/components/AddNewsForm";
import NewsManager from "@/components/NewsManager";
import Title from "@/components/Title";
import { base_api_url } from "@/config/config";
import Image from "next/image";

const Home = async () => {

  const news_data = await fetch(`${base_api_url}/api/all/news`, {
    next: {
      revalidate: 5,
    }
  });

  let news = await news_data?.json()
  news = news?.news || {} 

  return (
    <div>
     <main>
      <HeadLines news={news} />
  <div className="bg-slate-100">
    <div className="px-4 md:px-8 py-8">
      
      
      <div className="flex flex-wrap">
        <div className="w-full lg:w-6/12">
          <LatestNews/>
        </div>

      <div className="w-full lg:w-6/12 mt-5 lg:mt-5">
      <div className="flex w-full flex-col gap-y-[14px] pl-0 lg:pl-2">
      <Title title="Technology" />
      <LocalNewsWrapper category="Technology" apiNews={news["Technology"] || []} />
       </div> 
       </div> 
      </div> 

      <PopularNews type="Popular News" />

      {/* first Section  */}
      <div className="w-full">
        <div className="flex flex-wrap">
          <div className="w-full lg:w-8/12">
            <LocalNewsWrapper category="Sports" apiNews={news["Sports"] || []} type="details_news_row" />
            
            <LocalNewsWrapper category="Health" apiNews={news["Health"] || []} type="details_news" />
          </div>

          <div className="w-full lg:w-4/12">
        <LocalNewsWrapper category="Education" apiNews={news["Education"] || []} type="details_news_col" />
          </div>

        </div> 
      </div>

       {/* 2nd Section  */}
       <div className="w-full">
        <div className="flex flex-wrap">
          <div className="w-full lg:w-4/12">
          <div className="pl-3">
          <LocalNewsWrapper category="Business" apiNews={news["Business"] || []} type="details_news_col" /> 
          </div> 
          </div>

          <div className="w-full lg:w-8/12">
          <div className="pl-3">
          <LocalNewsWrapper category="Travel" apiNews={news["Travel"] || []} type="details_news_row" />

          <LocalNewsWrapper category="International" apiNews={news["International"] || []} type="details_news" />
          </div>
          </div>

        </div> 
      </div>


      {/* 3nd Section  */}
      <div className="w-full">
        <div className="flex flex-wrap">
          <div className="w-full lg:w-8/12">
            <LocalNewsWrapper category="Technology" apiNews={news["Technology"] || []} type="details_news_row" />
            
          </div>

          <div className="w-full lg:w-4/12">
          <div className="pl-3">
             <RecentNews/>
          </div>  
          </div> 
        </div> 
      </div>




    </div> 
  </div> 

      
     </main>
     <AddNewsForm />
     <NewsManager />
     </div>

  );
}

export default Home;