const mongoose = require('mongoose');

// Define the Event Schema
const EventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true // Remove whitespace from both ends of a string
    },
    date: {
        type: Date,
        required: true
    },
    location: {
        type: String,
        required: true,
        trim: true
    },
    organizer: {
        type: String, // Storing organizer's name directly
        required: true,
        trim: true
    },
    organizerId: {
        type: mongoose.Schema.Types.ObjectId, // Reference to the User who organized the event
        ref: 'User', // Refers to the 'User' model
        required: true
    },
    description: {
        type: String,
        default: ''
    },
}, { timestamps: true }); // Mongoose will automatically manage createdAt and updatedAt fields

// Export the Event model
module.exports = mongoose.model('Event', EventSchema);
