const express = require('express');
const { postJob, getJobs } = require('../controllers/jobController');
const authMiddleware = require('../utils/authMiddleware'); // Protect routes
const router = express.Router();

// POST /api/jobs (Manager posts a job)
router.post('/', authMiddleware, postJob);

// GET /api/jobs (Students browse jobs)
router.get('/', authMiddleware, getJobs);

module.exports = router;