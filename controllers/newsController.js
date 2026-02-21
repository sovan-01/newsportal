// In-memory storage for news with test data
let newsArticles = [
  {
    _id: "1",
    title: "Test Sports News with Image",
    description: "This is a test sports news article with an image",
    category: "Sports",
    image: "https://via.placeholder.com/400x300/0066cc/ffffff?text=Sports+News",
    status: "active",
    date: new Date().toLocaleDateString(),
    author: "Test Admin",
    authorId: "admin1",
    createdAt: new Date(),
    slug: "test-sports-news-with-image"
  },
  {
    _id: "2", 
    title: "Technology Update",
    description: "Latest technology news",
    category: "Technology",
    image: "https://via.placeholder.com/400x300/009900/ffffff?text=Tech+News",
    status: "active",
    date: new Date().toLocaleDateString(),
    author: "Tech Writer",
    authorId: "tech1",
    createdAt: new Date(),
    slug: "technology-update"
  },
  {
    _id: "3",
    title: "International Breaking News",
    description: "Major international development happening worldwide",
    category: "International",
    image: "https://via.placeholder.com/400x300/cc0000/ffffff?text=International+News",
    status: "active",
    date: new Date().toLocaleDateString(),
    author: "International Reporter",
    authorId: "intl1",
    createdAt: new Date(),
    slug: "international-breaking-news"
  }
];

const createNews = (req, res) => {
  try {
    console.log('Create news request:', req.body);
    console.log('User info:', req.userInfo);
    
    const { title, description } = req.body;
    const { userInfo } = req;
    
    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }
    
    const newNews = {
      _id: Date.now().toString(),
      title,
      description,
      image: 'https://via.placeholder.com/300x200',
      status: 'active',
      date: new Date().toLocaleDateString(),
      author: userInfo?.name || userInfo?.email || 'Writer',
      authorId: userInfo?.id,
      createdAt: new Date()
    };
    
    newsArticles.push(newNews);
    console.log('News created:', newNews);
    res.json({ message: 'News created successfully', news: newNews });
  } catch (error) {
    console.error('Create news error:', error);
    res.status(500).json({ message: 'Failed to create news', error: error.message });
  }
};

const get_images = (req, res) => res.json([]);
const add_images = (req, res) => res.json({ ok: true });

const get_dashboard_news = (req, res) => {
  res.json({ news: newsArticles });
};

const get_edit_dashboard_news = (req, res) => {
  const { news_id } = req.params;
  const news = newsArticles.find(n => n._id === news_id);
  if (news) {
    res.json({ news });
  } else {
    res.status(404).json({ message: 'News not found' });
  }
};

const update_news = (req, res) => {
  const { news_id } = req.params;
  const { title, category, description, image } = req.body;
  
  const newsIndex = newsArticles.findIndex(n => n._id === news_id);
  if (newsIndex !== -1) {
    newsArticles[newsIndex] = {
      ...newsArticles[newsIndex],
      title,
      category,
      description,
      image: image || newsArticles[newsIndex].image
    };
    res.json({ message: 'News updated successfully', news: newsArticles[newsIndex] });
  } else {
    res.status(404).json({ message: 'News not found' });
  }
};
const delete_news = (req, res) => {
  const { news_id } = req.params;
  const initialLength = newsArticles.length;
  newsArticles = newsArticles.filter(news => news._id !== news_id);
  
  if (newsArticles.length < initialLength) {
    res.json({ message: "News deleted successfully" });
  } else {
    res.status(404).json({ message: "News not found" });
  }
};
const update_news_status = (req, res) => {
  const { news_id } = req.params;
  const { status } = req.body;
  
  const newsIndex = newsArticles.findIndex(n => n._id === news_id);
  if (newsIndex !== -1) {
    newsArticles[newsIndex].status = status;
    res.json({ message: 'News status updated successfully', news: newsArticles[newsIndex] });
  } else {
    res.status(404).json({ message: 'News not found' });
  }
};

// Frontend APIs
const get_all_news = (req, res) => res.json([]);
const get_categories = (req, res) => res.json([]);

const get_details_news = (req, res) => res.json({});
const get_category_news = (req, res) => res.json([]);

const get_popular_news = (req, res) => res.json([]);
const get_latest_news = (req, res) => res.json([]);
const get_recent_news = (req, res) => res.json([]);
const get_images_news = (req, res) => res.json([]);

const news_search = (req, res) => res.json([]);
const news_statistics = (req, res) => res.json({});

module.exports = {
  createNews,            // ✅ MATCHES ROUTES
  get_images,
  add_images,
  get_dashboard_news,
  get_edit_dashboard_news,
  update_news,
  delete_news,
  update_news_status,
  get_all_news,
  get_categories,
  get_details_news,
  get_category_news,
  get_popular_news,
  get_latest_news,
  get_recent_news,
  get_images_news,
  news_search,
  news_statistics
};
