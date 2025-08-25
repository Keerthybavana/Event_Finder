const express = require('express');
const router = express.Router();
const { authenticateToken } = require('./authRoutes'); // Import authentication middleware
const Post = require('../models/Post'); // Import the Post Mongoose model

// POST /api/posts/ - Create a new post
// This route is protected by the authenticateToken middleware.
router.post('/', authenticateToken, async (req, res) => {
    const { title, description } = req.body;
    // The author's name and ID are extracted from req.user, which was set by authenticateToken
    const author = req.user.name;
    const authorId = req.user.id; // This is the user's MongoDB _id

    // Input validation
    if (!title || !description) {
        return res.status(400).json({ msg: 'Title and description are required.' });
    }

    try {
        const newPost = new Post({
            title,
            description,
            author,
            authorId,
        });

        await newPost.save(); // Save the new post to MongoDB
        res.status(201).json({ msg: 'Post created successfully!', post: newPost });
    } catch (error) {
        console.error('Create post error:', error);
        res.status(500).json({ msg: 'Server error during post creation.' });
    }
});

// GET /api/posts/ - Fetch all posts
// This route is also protected by the authenticateToken middleware.
router.get('/', authenticateToken, async (req, res) => {
    try {
        // Fetch all posts from MongoDB and sort them by createdAt in descending order (latest first)
        const posts = await Post.find().sort({ createdAt: -1 });
        res.status(200).json(posts);
    } catch (error) {
        console.error('Fetch posts error:', error);
        res.status(500).json({ msg: 'Server error while fetching posts.' });
    }
});

// --- NEW: DELETE /api/posts/:id - Delete a post ---
// This route is protected by the authenticateToken middleware and checks for author authorization.
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        const postId = req.params.id;
        const userId = req.user.id; // ID of the authenticated user

        // Find the post by ID
        const post = await Post.findById(postId);

        // Check if the post exists
        if (!post) {
            return res.status(404).json({ msg: 'Post not found.' });
        }

        // Check if the authenticated user is the author of the post
        // Mongoose _id is an ObjectId, so convert userId to ObjectId for comparison
        if (post.authorId.toString() !== userId.toString()) {
            return res.status(403).json({ msg: 'Unauthorized: You are not the author of this post.' });
        }

        // If authorized, delete the post
        await post.deleteOne(); // Using deleteOne() on the document instance

        res.status(200).json({ msg: 'Post deleted successfully!' });

    } catch (error) {
        console.error('Delete post error:', error);
        // Handle cases where the ID format is invalid (e.g., not a valid MongoDB ObjectId)
        if (error.kind === 'ObjectId') {
            return res.status(400).json({ msg: 'Invalid Post ID format.' });
        }
        res.status(500).json({ msg: 'Server error during post deletion.' });
    }
});

module.exports = router;
