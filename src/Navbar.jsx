import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'; // Import useNavigate and useLocation
import './App.css'

// Navbar receives props from App.jsx
const Navbar = ({ isLoggedIn, handleLogout, searchQuery, handleSearch }) => {
  const navigate = useNavigate(); // Use navigate from react-router-dom
  const location = useLocation(); // Use location from react-router-dom

  // Function to check if a link is active, now using its own location
  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <div>
        <div id='nav'>

        <Link to="/Comp1" className={`nav-button ${isActive('/Comp1')}`}>
            Home
        </Link>
        <Link to="/Comp2" className={`nav-button ${isActive('/Comp2')}`}>
            About
        </Link>
       <input id='sea' type="search" placeholder="Search for anything" className="search" value={searchQuery} onChange={handleSearch} />
      {/* Assuming /Comp3 is your Contact Us page and is protected by ProtectedRoute in App.jsx */}
      <Link to="/Comp3" className={`nav-button ${isActive('/Comp3')}`}>
        Contact US
      </Link>
          {/* Example: Corrected Assignments button to use Link for navigation consistency */}
          <Link to="/Assignments" className={`nav-button ${isActive('/Assignments')}`}>
            Assignments
          </Link>
          
          {/* This is the section that handles Login/Logout button display */}
          {isLoggedIn ? (
          // If loggedIn is true, show Logout button
          <button 
            onClick={handleLogout}
            className="logout-button">
            Logout
          </button> 
          ) : (
          // If loggedIn is false, show Login and Signup buttons
          <div className="auth-links">
          <button 
              className={`nav-button ${isActive('/login')}`}
              onClick={() => navigate('/login')}>
              Login
            </button>
            <span>/</span>
          <button 
              className={`nav-button ${isActive('/Register')}`}
              onClick={() => navigate('/Register')}>
              Signup</button>
          </div>)}
      {/* The following links are somewhat redundant given the Login/Signup buttons above, consider consolidating */}
    </div>
    </div>
  )
}

export default Navbar;
