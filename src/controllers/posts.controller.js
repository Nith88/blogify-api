// src/controllers/posts.controller.js

const postService = require('../services/posts.service.js');

// GET /api/v1/posts
const getAllPosts = async (req, res, next) => {
  try {
    const posts = await postService.getAllPosts();

    res.status(200).json({
      success: true,
      data: {
        posts
      },
      error: null
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/v1/posts/:postId
const getPostById = async (req, res, next) => {
  try {
    const postId = req.params.postId;
    const post = await postService.getPostById(postId);

    // CRITICAL: Check if the post was found.
    if (!post) {
      return res.status(404).json({
        success: false,
        error: { message: `Post with ID ${postId} not found` }
      });
    }

    res.status(200).json({
      success: true,
      data: post
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/v1/posts
const createPost = async (req, res, next) => {
  try {
    // CRITICAL: Get author from authenticated user
    const postData = {
      ...req.body,
      author: req.user.id
    };
    const newPost = await postService.createPost(postData);

    res.status(201).json({
      success: true,
      data: newPost
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/v1/posts/:postId
const updatePost = async (req, res, next) => {
  try {
    const postId = req.params.postId;
    const updateData = req.body;

    // CRITICAL: Fetch the original post to check ownership
    const post = await postService.getPostById(postId);
    if (!post) {
      return res.status(404).json({
        success: false,
        error: { message: `Post with ID ${postId} not found` }
      });
    }

    // CRITICAL: Verify user is the owner of the post
    if (post.author._id.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: { message: 'Not authorized to update this post' }
      });
    }

    const updatedPost = await postService.updatePost(postId, updateData);

    res.status(200).json({
      success: true,
      data: updatedPost
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/v1/posts/:postId
const deletePost = async (req, res, next) => {
  try {
    const postId = req.params.postId;

    // CRITICAL: Fetch the post to check ownership
    const post = await postService.getPostById(postId);
    if (!post) {
      return res.status(404).json({
        success: false,
        error: { message: `Post with ID ${postId} not found` }
      });
    }

    // CRITICAL: Verify user is the owner of the post
    if (post.author._id.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: { message: 'Not authorized to delete this post' }
      });
    }

    const deletedPost = await postService.deletePost(postId);

    res.status(200).json({
      success: true,
      data: { message: 'Post deleted successfully.' }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
};
