import React, { useState } from 'react';
import '../styles/Login.css';

const roles = [
  { name: 'Admin', icon: '🧑‍💼' },
  { name: 'Warehouse Manager', icon: '🏢' },
  { name: 'Delivery Staff', icon: '🚚' },
];

function LoginPage({ onLogin }) {
  const [selectedRole, setSelectedRole] = useState(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleLoginClick = (role) => {
    setSelectedRole(role);
  };

  const handleInputChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isRegistering) {
      if (formData.password !== formData.confirmPassword) {
        alert('Passwords do not match!');
        return;
      }

      alert(`Registering ${formData.name} as ${selectedRole}`);
      // Can later connect this to a backend API

    } else {
      alert(`Logged in as ${selectedRole}`);
      
      // Notify parent App.jsx
      onLogin(selectedRole);

      // Redirect based on role
      if (selectedRole === 'Admin') window.location.href = '/admin';
      else if (selectedRole === 'Warehouse Manager') window.location.href = '/warehouse';
      else if (selectedRole === 'Delivery Staff') window.location.href = '/delivery';
    }
  };

  return (
    <div className="container">
      <h1 className="title">Logistics Management System</h1>

      {!selectedRole ? (
        <div className="card-container">
          {roles.map((role) => (
            <div className="role-card" key={role.name}>
              <div className="icon">{role.icon}</div>
              <h2>{role.name}</h2>
              <button onClick={() => handleLoginClick(role.name)}>
                Login as {role.name}
              </button>
            </div>
          ))}
        </div>
      ) : (
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>{isRegistering ? 'Register' : 'Login'} as {selectedRole}</h2>

          {isRegistering && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              value={formData.name}
              onChange={handleInputChange}
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            value={formData.email}
            onChange={handleInputChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            value={formData.password}
            onChange={handleInputChange}
          />

          {isRegistering && (
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              required
              value={formData.confirmPassword}
              onChange={handleInputChange}
            />
          )}

          <button type="submit">
            {isRegistering ? 'Register' : 'Login'}
          </button>

          <button
            type="button"
            onClick={() => setIsRegistering(!isRegistering)}
          >
            {isRegistering ? 'Already have an account? Login' : 'New user? Register'}
          </button>

          <button
            type="button"
            className="back"
            onClick={() => {
              setSelectedRole(null);
              setIsRegistering(false);
            }}
          >
            Back
          </button>
        </form>
      )}
    </div>
  );
}

export default LoginPage;
