import React from 'react';
import { Link } from 'react-router-dom';
import './App.css'; // Assuming styles will be in App.css

const Header = () => {
  return (
    <header className="app-top-header">
      <div className="top-header-content">
        <Link to="/Comp1" className="logo-link"> {/* Assuming Comp1 is home */}
          {/* You can use an <img> tag here for an actual logo */}
          <span className="logo-text"><img src='https://static.vecteezy.com/system/resources/previews/019/088/891/non_2x/innovation-icon-for-your-website-mobile-presentation-and-logo-design-free-vector.jpg' height={50} width={50}></img>InnovationHub</span>
        </Link>
        <div className="header-tagline">
          Your Trusted Partner for Innovative Solutions
        </div>
      </div>
    </header>
  );
};

export default Header;