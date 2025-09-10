import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react'; // eye icons

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const navigate = useNavigate();

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    
    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters long!");
      return;
    }
    
    // Check if email already exists
    const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const existingUser = storedUsers.find(user => user.email === formData.email);
    
    if (existingUser) {
      alert("An account with this email already exists!");
      return;
    }
    
    // Save user data to localStorage
    const newUser = {
      name: formData.name,
      surname: formData.surname,
      email: formData.email,
      password: formData.password,
      createdAt: new Date().toISOString()
    };
    
    storedUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(storedUsers));
    
    alert(`Welcome to PAWtner, ${formData.name}! Your account has been created successfully. Please log in with your credentials.`);
    
    // Reset form
    setFormData({
      name: '',
      surname: '',
      email: '',
      password: '',
      confirmPassword: '',
    });
    
    // Redirect to login page
    navigate('/login');
  };

  return (
    <div className="signup-container">
      <div className="cat-side" aria-hidden="true">
        <img src="/Images/catleft.svg" alt="" className="side-illustration cat-left" />
      </div>
      <div className="dog-side" aria-hidden="true">
        <img src="/Images/dogright.svg" alt="" className="side-illustration dog-right" />
      </div>
      <div className="signup-form">
        <h2>Register</h2>
        <p>Fill in the details below to create your Pawtner account</p>
        <form onSubmit={handleSubmit}>
          <div className="name-row">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="surname"
              placeholder="Surname"
              value={formData.surname}
              onChange={handleChange}
              required
            />
          </div>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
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
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={handleChange}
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
          <button type="submit" className="signup-btn">Sign Up</button>
          <p>Already have an account? <Link to="/login">Log In Here</Link></p>
        </form>
      </div>
      <div className="welcome-section">
        <img src="/Images/catsignup.svg" alt="Center Cat" className="center-cat" />
      </div>
    </div>
  );
};

export default Signup;