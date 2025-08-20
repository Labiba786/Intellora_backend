require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const startInactivityJob = require('./jobs/inactivityJob');

const PORT = process.env.PORT || 5000;

// Connect to database
connectDB().then(() => {
    // Start background jobs after DB connection
    startInactivityJob();
    
    // Start server
    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
}).catch(error => {
    console.error('Failed to start server:', error);
    process.exit(1);
});