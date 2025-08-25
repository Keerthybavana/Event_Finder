const express = require('express');
const router = express.Router();
const { authenticateToken } = require('./authRoutes'); // Import authentication middleware
const Event = require('../models/Event'); // Import Event model
const EventParticipant = require('../models/EventParticipant'); // Import EventParticipant model

// @route   POST /api/events
// @desc    Create a new event
// @access  Private (Authenticated)
router.post('/', authenticateToken, async (req, res) => {
    const { title, date, location, description } = req.body;
    const organizer = req.user.name; // Get organizer name from authenticated user payload
    const organizerId = req.user.id; // Get organizer ID from authenticated user payload

    // Basic validation
    if (!title || !date || !location || !organizer || !description) {
        return res.status(400).json({ msg: 'Please provide title, date, location, description, and organizer for the event.' });
    }

    try {
        const newEvent = new Event({
            title,
            date,
            location,
            organizer,
            organizerId,
            description
        });

        const event = await newEvent.save(); // Save the new event to MongoDB
        res.status(201).json({ msg: 'Event created successfully!', event });

    } catch (err) {
        console.error('Server error creating event:', err.message);
        res.status(500).send('Something went wrong on our end while creating the event.');
    }
});

// @route   GET /api/events
// @desc    Fetch all upcoming events, sorted by nearest date. Includes user's participation status.
// @access  Private (Authenticated)
router.get('/', authenticateToken, async (req, res) => {
    try {
        const userId = req.user.id; // Get the ID of the authenticated user

        // Find events that are in the future or today, sort by date in ascending order (upcoming first)
        const events = await Event.find({ date: { $gte: new Date() } }).sort('date');

        // For each event, include participation counts and the current user's status
        const eventsWithParticipation = await Promise.all(events.map(async (event) => {
            const interestedCount = await EventParticipant.countDocuments({ eventId: event._id, status: 'interested' });
            const goingCount = await EventParticipant.countDocuments({ eventId: event._id, status: 'going' });

            // Check current user's status for this event
            const userParticipation = await EventParticipant.findOne({ userId, eventId: event._id });
            const currentUserStatus = userParticipation ? userParticipation.status : null;

            return {
                ...event.toObject(), // Convert Mongoose document to plain JS object
                interestedCount,
                goingCount,
                currentUserStatus // 'interested', 'going', or null
            };
        }));

        res.json(eventsWithParticipation); // Send back the array of events

    } catch (err) {
        console.error('Server error fetching events:', err.message);
        res.status(500).send('Something went wrong on our end while fetching events.');
    }
});

// @route   POST /api/events/:eventId/participate
// @desc    Record or update user's participation status for an event
// @access  Private (Authenticated)
router.post('/:eventId/participate', authenticateToken, async (req, res) => {
    const userId = req.user.id; // Get userId from authenticated user
    const eventId = req.params.eventId;
    const { status } = req.body; // 'interested' or 'going'

    if (!['interested', 'going'].includes(status)) {
        return res.status(400).json({ msg: 'Invalid participation status. Must be "interested" or "going".' });
    }

    try {
        // Find if an existing participation entry exists for this user and event
        let participant = await EventParticipant.findOne({ userId, eventId });

        if (participant) {
            // If exists, update their status
            participant.status = status;
            await participant.save();
            res.json({ msg: 'Participation status updated!', participant });
        } else {
            // If not, create a new entry
            const newParticipant = new EventParticipant({
                userId,
                eventId,
                status
            });
            await newParticipant.save();
            res.status(201).json({ msg: 'Participation recorded!', participant: newParticipant });
        }

    } catch (err) {
        console.error('Server error recording participation:', err.message);
        // Check for duplicate key error (user can only participate once per event, handled by unique index)
        if (err.code === 11000) {
            return res.status(400).json({ msg: 'You have already recorded your participation for this event.' });
        }
        res.status(500).send('Something went wrong on our end while recording participation.');
    }
});

module.exports = router;
