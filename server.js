require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');
const findTeamsRoutes = require('./routes/findTeamsRoutes')

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

// Middleware
app.use(cors({
    origin:[
        "http://localhost:5173",
        "https://hackateam.netlify.app"
    ],
    credentials:true
}));
app.use(bodyParser.json());

// Define routes
app.use('/api/profile',profileRoutes)
app.use('/api/auth',authRoutes);
app.use('/api/find-team',findTeamsRoutes);
app.get('/', (req, res) => {
    res.send('Hackathon Partner Finder API is running')
});
// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});