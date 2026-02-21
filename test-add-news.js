// Simple test to add news with image to backend
const newsArticles = [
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
  }
];

console.log("Test news data:", JSON.stringify(newsArticles, null, 2));