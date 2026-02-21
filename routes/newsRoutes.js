const router = require('express').Router();
const newsController = require('../controllers/newsController');
const middleware = require('../middlewares/middleware');
const multer = require('multer');
const path = require('path');

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Debug (optional – remove later)
console.log('middleware.auth =', middleware.auth);
console.log('newsController.createNews =', newsController.createNews);

// --------------------
// Admin / Dashboard
// --------------------
router.post(
  '/api/news/add',
  middleware.auth,
  middleware.role,
  upload.single('image'),
  newsController.createNews
);

// --------------------
// TEMP SAFE ROUTES
// --------------------
const notImplemented = (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
};

router.get('/api/images', middleware.auth, middleware.role, notImplemented);
router.post('/api/images/add', middleware.auth, middleware.role, notImplemented);

router.get('/api/news', middleware.auth, middleware.role, newsController.get_dashboard_news);
router.get('/api/edit/news/:news_id', middleware.auth, middleware.role, newsController.get_edit_dashboard_news);

router.put('/api/news/update/:news_id', middleware.auth, middleware.role, newsController.update_news);
router.delete('/api/news/delete/:news_id', middleware.auth, middleware.role, newsController.delete_news);
router.put('/api/news/status-update/:news_id', middleware.auth, middleware.role, newsController.update_news_status);

// --------------------
// Frontend APIs
// --------------------
router.get('/api/all/news', newsController.get_all_news);
router.get('/api/category/all', notImplemented);

router.get('/api/news/details/:slug', notImplemented);
router.get('/api/category/news/:category', notImplemented);

router.get('/api/popular/news', notImplemented);
router.get('/api/latest/news', newsController.get_latest_news);
router.get('/api/recent/news', notImplemented);
router.get('/api/images/news', notImplemented);

router.get('/api/search/news', notImplemented);
router.get('/api/news-statistics', notImplemented);

module.exports = router;
