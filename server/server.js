// Load environment variables from .env file
require('dotenv').config();

// Import necessary packages
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // CORRECTED: Should be require('cors')

// Import authentication, post, and event routes
const { router: authRouter } = require('./routes/authRoutes'); // Destructure router from authRoutes
const postRoutes = require('./routes/postRoutes');
const eventRoutes = require('./routes/eventRoutes'); // Import event routes

// Create an Express application instance
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware: Used to parse JSON bodies from incoming requests
app.use(express.json());
// Enable CORS for all routes (for development). In production, restrict this to your frontend domain.
app.use(cors());

// Connect to MongoDB
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            // useCreateIndex and useFindAndModify are deprecated/not needed in Mongoose 6+
        });
        console.log('MongoDB Connected Successfully! 🎉');
    } catch (err) {
        console.error('MongoDB Connection Error: ❌', err.message);
        process.exit(1);
    }
};

// Call the function to connect to the database
connectDB();

// --- API Routes ---
// Use authentication routes
app.use('/api/auth', authRouter); // Use the destructured router
// Use post routes
app.use('/api/posts', postRoutes);
// Use event routes
app.use('/api/events', eventRoutes);

// Basic route to check if the server is running
app.get('/', (req, res) => {
    res.send('API is running...');
});

// Start the server
app.listen(PORT, () => console.log(`Server running on port ${PORT} 🔥`));
