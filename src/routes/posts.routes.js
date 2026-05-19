// src/routes/posts.routes.js

const express = require('express');
const router = express.Router();

// Middleware import
const protect = require('../middleware/auth.middleware.js');

// Controller import
const postController = require('../controllers/posts.controller.js');

// Routes

// GET all posts (public)
router.get('/', postController.getAllPosts);

// GET single post by ID (public)
router.get('/:postId', postController.getPostById);

// CREATE new post (protected)
router.post('/', protect, postController.createPost);

// UPDATE post by ID (protected)
router.patch('/:postId', protect, postController.updatePost);

// DELETE post by ID (protected)
router.delete('/:postId', protect, postController.deletePost);

module.exports = router;