const Job = require('../models/Job');

// Manager posts a job
exports.postJob = async (req, res) => {
  try {
    const { title, date, pay, location } = req.body;
    const job = new Job({
      title,
      date,
      pay,
      location,
      manager: req.user.id // From authMiddleware
    });

    await job.save();
    res.status(201).json(job);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Students get all jobs
exports.getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().populate('manager', 'name');
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};