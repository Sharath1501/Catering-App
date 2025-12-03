// Register a new user
async function register() {
    const userData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      password: document.getElementById('password').value,
      role: document.querySelector('input[name="role"]:checked').value,
      hostel: document.getElementById('hostel').value
    };
  
    try {
      const response = await fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      alert("Registration successful! Please login.");
      window.location.href = 'student-dashboard.html';
    } catch (err) {
      alert("Registration failed: " + err.message);
    }
  }
  
  // Login user
  async function login() {
    const credentials = {
      email: document.getElementById('email').value,
      password: document.getElementById('password').value
    };
  
    try {
      const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      const data = await response.json();
      localStorage.setItem('token', data.token); // Save JWT token
      window.location.href = data.role === 'student' 
        ? 'student-dashboard.html' 
        : 'manager-dashboard.html';
    } catch (err) {
      alert("Login failed: Invalid email or password");
    }
  }