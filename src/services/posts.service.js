// src/services/posts.service.js

const Post = require('../models/post.model.js');

/**
 * Get all posts with author information
 * @returns {Promise<Array>} - Array of posts with populated author data
 */
const getAllPosts = async () => {
  try {
    const posts = await Post.find().populate('author', 'name email');
    return posts;
  } catch (error) {
    throw new Error(`Error fetching posts: ${error.message}`);
  }
};

/**
 * Get a single post by ID with author information
 * @param {string} postId - The ID of the post to retrieve
 * @returns {Promise<Object|null>} - Post object with populated author data or null if not found
 */
const getPostById = async (postId) => {
  try {
    const post = await Post.findById(postId).populate('author', 'name email');
    return post;
  } catch (error) {
    throw new Error(`Error fetching post: ${error.message}`);
  }
};

/**
 * Create a new post
 * @param {Object} postData - The post data (title, content, author)
 * @returns {Promise<Object>} - The created post object
 */
const createPost = async (postData) => {
  try {
    const post = new Post(postData);
    const savedPost = await post.save();
    // Populate author information after saving
    const populatedPost = await savedPost.populate('author', 'name email');
    return populatedPost;
  } catch (error) {
    throw new Error(`Error creating post: ${error.message}`);
  }
};

/**
 * Update a post by ID
 * @param {string} postId - The ID of the post to update
 * @param {Object} updateData - The data to update (title, content, author)
 * @returns {Promise<Object|null>} - Updated post object or null if not found
 */
const updatePost = async (postId, updateData) => {
  try {
    const post = await Post.findByIdAndUpdate(
      postId,
      updateData,
      { new: true, runValidators: true }
    ).populate('author', 'name email');
    return post;
  } catch (error) {
    throw new Error(`Error updating post: ${error.message}`);
  }
};

/**
 * Delete a post by ID
 * @param {string} postId - The ID of the post to delete
 * @returns {Promise<Object|null>} - Deleted post object or null if not found
 */
const deletePost = async (postId) => {
  try {
    const post = await Post.findByIdAndDelete(postId);
    return post;
  } catch (error) {
    throw new Error(`Error deleting post: ${error.message}`);
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
};
