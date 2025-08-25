const mongoose = require('mongoose');

// Define the EventParticipant Schema
const EventParticipantSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId, // Link to the User model
        ref: 'User', // Reference the 'User' model
        required: true
    },
    eventId: {
        type: mongoose.Schema.Types.ObjectId, // Link to the Event model
        ref: 'Event', // Reference the 'Event' model
        required: true
    },
    status: {
        type: String,
        enum: ['interested', 'going'], // Only allow these two values
        required: true
    }
}, { timestamps: true });

// Ensure a user can only have one status per event
EventParticipantSchema.index({ userId: 1, eventId: 1 }, { unique: true });

// Export the EventParticipant model
module.exports = mongoose.model('EventParticipant', EventParticipantSchema);
