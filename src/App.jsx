import React, { useState, useEffect } from 'react' // Added useState, useEffect
import {Route, Routes, useLocation, useNavigate} from 'react-router-dom' // Added useLocation, useNavigate
import Comp1 from './Comp1'
import Comp2 from './Comp2'
import Comp3 from './Comp3'
import Navbar from './Navbar'
import './App.css'
import Assignments from './Assignments'
import Register from './Register'
import Login from './Login'
import ProtectedRoute from './ProtectedRoute'; // Import ProtectedRoute
import ExplorePage from './ExplorePage'; // Import the new ExplorePage
import Header from './Header'; // Import the Header component
import Footer from './Footer'; // Import the Footer component
// import Search from './Search'
// import Corousel from './corousel'
// import Card from './Card'
const App = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  // Initialize isLoggedIn from localStorage
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem("Login") === "yes");

  useEffect(() => {
    // This effect can be used to listen to storage changes or other side effects
    // For now, we'll just ensure the state reflects localStorage on changes if needed elsewhere.
    // Or, more simply, update it when login/logout actions occur.
    setIsLoggedIn(localStorage.getItem("Login") === "yes");
  }, [location]); // Re-check on route change, or manage more directly via login/logout

  // The 'check' function was unused and its logic is better handled by protected routes or direct navigation.

  // Function to check if a link is active
  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  // Handle search input
  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    // You can implement search functionality here
  };

  // Handle logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("Login"); // Prefer removeItem or set to a clear "false" state
    navigate('/');
  };

  // Function to handle successful login
// In App.jsx
const handleLoginSuccess = () => {
  console.log('App: handleLoginSuccess called.');
  setIsLoggedIn(true);
  localStorage.setItem("Login", "yes"); 
  console.log('App: localStorage Login is now:', localStorage.getItem("Login"));
  // You might want to navigate the user here, e.g.,
  // const { from } = location.state || { from: { pathname: "/Comp1" } };
  // navigate(from, { replace: true });
}; // Removed extra closing brace here

  return (
    <div className="app-container"> {/* Added a wrapper div for flex layout */}
     <Header /> {/* Add the Header component here */}
     <Navbar
      isLoggedIn={isLoggedIn}
      handleLogout={handleLogout}
      searchQuery={searchQuery}
      handleSearch={handleSearch}
    />

      <main className="main-content"> {/* Added a main content wrapper */}
        <Routes>
          {/* Public routes */}
          <Route path ='/Register' element={<Register/>}></Route>
          <Route path='/login' element={<Login onLoginSuccess={handleLoginSuccess} />} />

          {/* Protected routes */}
          <Route 
            path ='/Comp1' 
            element={<ProtectedRoute><Comp1/></ProtectedRoute>}/>
          <Route 
            path ='/Comp2' 
            element={<ProtectedRoute><Comp2/></ProtectedRoute>}/>
          <Route 
            path ='/Comp3' 
            element={<ProtectedRoute><Comp3/></ProtectedRoute>}/>
          <Route 
            path ='/Assignments' 
            element={<ProtectedRoute><Assignments/></ProtectedRoute>}/>
          <Route
            path="/explore/:cardId"
            element={<ProtectedRoute><ExplorePage /></ProtectedRoute>}
          />
        </Routes>
        {/* { <Corousel/>
        <Card/> */}
      </main>
      <Footer />
    </div>
  )
}
export default App;
