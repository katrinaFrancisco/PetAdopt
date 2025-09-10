import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react'; // eye icons

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  // Mock registered user data (in a real app, this would come from a backend)
  const registeredUser = {
    email: 'user@example.com', // Replace with actual registered email
    password: 'password123',   // Replace with actual registered password
    name: 'John Doe',         // User's name for profile
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check if user exists in localStorage (from signup)
    const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const user = storedUsers.find(u => u.email === email && u.password === password);
    
    if (user) {
      // Store current user session
      localStorage.setItem('currentUser', JSON.stringify({
        name: user.name,
        surname: user.surname,
        email: user.email
      }));
      
      // Redirect to landing page
      navigate('/');
      alert(`Welcome back, ${user.name}!`);
    } else if (email === registeredUser.email && password === registeredUser.password) {
      // Fallback for demo user
      localStorage.setItem('currentUser', JSON.stringify(registeredUser));
      navigate('/');
      alert(`Welcome back, ${registeredUser.name}!`);
    } else {
      alert('Invalid email or password!');
    }
  };

  return (
    <div className="login-container">
      <div className="cat-side" aria-hidden="true">
        <img src="/Images/catleft.svg" alt="" className="side-illustration cat-left" />
      </div>
      <div className="dog-side" aria-hidden="true">
        <img src="/Images/dogright.svg" alt="" className="side-illustration dog-right" />
      </div>
      <div className="welcome-section">
        <img src="/Images/loginlogo.svg" alt="Center Dog" className="center-dog" />
      </div>
      <div className="login-form">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="login-email">E-mail</label>
            <input
              type="email"
              id="login-email"
              name="login-email"
              placeholder="Enter your e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="password-field">
            <label htmlFor="login-password">Password</label>
            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="login-password"
                name="login-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={togglePassword}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          <button type="submit" className="login-btn">Log In</button>
          <p>
            Don't have an account? <Link to="/signup">Sign up here</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;