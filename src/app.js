const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const auth = require('./middleware/authMiddleware');
const limiter = require('./middleware/rateLimit');

const authRoutes = require('./routes/authRoutes');
const deviceRoutes = require('./routes/deviceRoutes');
const logRoutes = require('./routes/logRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/auth', authRoutes);
app.use('/devices', auth.protect, limiter, deviceRoutes);
// app.use('/devices/:id/logs', auth.protect, limiter, logRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

module.exports = app;