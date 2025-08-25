const mongoose = require('mongoose');

// Define the Post Schema
const PostSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true // Remove whitespace from both ends of a string
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    author: {
        type: String, // Storing author's name directly (can be denormalized for simplicity)
        required: true,
        trim: true
    },
    authorId: {
        type: mongoose.Schema.Types.ObjectId, // Reference to the User who created the post
        ref: 'User', // Refers to the 'User' model
        required: true
    },
}, { timestamps: true }); // Mongoose will automatically manage createdAt and updatedAt fields

// Export the Post model
module.exports = mongoose.model('Post', PostSchema);
