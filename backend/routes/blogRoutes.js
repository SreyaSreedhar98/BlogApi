const express = require('express');
const Router = express.Router();
exports.Router = Router;
const BlogController = require('../controllers/blogController');
const AuthMiddleware = require('../middleware/middleware')

Router.post('/createblog',AuthMiddleware,BlogController.createBlog);
Router.get('/allpost',BlogController.getPosts);
Router.put('/updatepost/:id',BlogController.updatePosts)
Router.delete('/deletepost/:id',BlogController.deletePosts)

// user routess


module.exports = Router;