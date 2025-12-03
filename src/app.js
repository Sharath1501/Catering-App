const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors()); // Allow frontend requests
app.use(express.json()); // Parse JSON bodies

// Routes
app.use('/api/auth', require('./routes/authRoutes')); // Login/register
app.use('/api/jobs', require('./routes/jobRoutes'));  // Job CRUD

app.get('/', (req, res) => {
    res.send('Student Job Manager API is running!');
  });
  
// Connect to DB
mongoose.connect(process.env.DB_URL)
  .then(() => console.log('MongoDB connected ✅'))
  .catch(err => console.log('DB error ❌:', err));

module.exports = app;