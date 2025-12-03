// Redirect to login if no token
if (!localStorage.getItem('token')) {
    window.location.href = 'login.html';
  }
// Fetch all jobs from backend
async function loadJobs() {
    try {
      const response = await fetch('http://localhost:3000/api/jobs');
      const jobs = await response.json();
      const jobsList = document.querySelector('.jobs-list');
      
      jobsList.innerHTML = jobs.map(job => `
        <div class="job-card">
          <h3>${job.title}</h3>
          <p><strong>Date:</strong> ${new Date(job.date).toLocaleDateString()}</p>
          <p><strong>Pay:</strong> ₹${job.pay}</p>
          <p><strong>Location:</strong> ${job.location}</p>
          <button onclick="acceptJob('${job._id}')">Accept Job</button>
        </div>
      `).join('');
    } catch (err) {
      console.error("Failed to load jobs:", err);
    }
  }
  
  // Accept a job (student)
  async function acceptJob(jobId) {
    const token = localStorage.getItem('token'); // Get JWT token from login
    try {
      const response = await fetch(`http://localhost:3000/api/jobs/${jobId}/accept`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        }
      });
      alert("Job accepted!");
      loadJobs(); // Refresh the list
    } catch (err) {
      alert("Failed to accept job. Are you logged in?");
    }
  }
  
  // Load jobs when page opens
  document.addEventListener('DOMContentLoaded', loadJobs);