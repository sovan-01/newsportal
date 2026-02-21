const express = require('express')
const router = express.Router()
const authController = require('../controllers/authController')
const middleware = require('../middlewares/middleware')

// PUBLIC
router.post('/api/login', authController.login)

// PROTECTED - Writers management
router.post('/api/writer/add', middleware.auth, middleware.role, authController.add_writer)
// New route path to bypass conflicts
router.get('/api/writers-list', middleware.auth, middleware.role, authController.get_writers)

// Keep original route for compatibility
router.get('/api/news/writers', middleware.auth, middleware.role, authController.get_writers)
router.get('/api/news/writer/:id', middleware.auth, middleware.role, authController.getWriterById)
router.put('/api/update/writer/:id', middleware.auth, middleware.role, authController.update_writer)
router.delete('/api/delete/writer/:id', middleware.auth, middleware.role, authController.delete_writer)

// PROTECTED - Profile management
router.put('/api/update-profile/:id', middleware.auth, middleware.role, authController.update_profile)
router.get('/api/profile/:id', middleware.auth, middleware.role, authController.get_profile)
router.post('/api/change-password', middleware.auth, authController.changePassword)

module.exports = router