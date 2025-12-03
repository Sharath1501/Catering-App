// Redirect to login if no token
if (!localStorage.getItem('token')) {
    window.location.href = 'login.html';
  }
// Post a new job
async function postJob(event) {
    event.preventDefault();
    const token = localStorage.getItem('token');
    const formData = {
      title: document.getElementById('job-title').value,
      date: document.getElementById('job-date').value,
      pay: document.getElementById('job-pay').value,
      location: document.getElementById('job-location').value
    };
  
    try {
      const response = await fetch('http://localhost:3000/api/jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify(formData)
      });
      alert("Job posted successfully!");
      document.getElementById('job-form').reset();
    } catch (err) {
      alert("Failed to post job. Check your inputs or login.");
    }
  }
  
  // Attach form submit event
  document.getElementById('job-form').addEventListener('submit', postJob);