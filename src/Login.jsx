import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom'; // Added useLocation
import './Loginpage.css';

const Login = ({ onLoginSuccess }) => { // Accept onLoginSuccess as a prop
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [username,setUsername]=useState("");
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const location = useLocation(); // Get location for redirecting after login

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);
        setLoading(true);

        // Frontend validation
        if (!email || !password) {
            setError("Fill the details");
            setLoading(false);
            return;
        }

        try {
            const res = await axios.post("http://127.0.0.1:8000/login/", {
                username,
                email,
                password
            });

            // Handle successful login
            if (res.status === 200) {
                setSuccess("Login Successful");
                alert("Login Successful")
                localStorage.setItem("Login",'yes') // Standardized to "Login" (PascalCase)
                localStorage.setItem('name',res.data.name)
                
                if (onLoginSuccess) {
                    onLoginSuccess(); // Call the callback from App.jsx
                }

                // Clear form
                setEmail("");
                setPassword("");
                // Redirect after successful login
                setTimeout(() => {
                    // Redirect to the page the user was trying to access, or a default page
                    const from = location.state?.from?.pathname || '/Comp1'; // Default to /Comp1
                    navigate(from, { replace: true });
                }, 1500);
            } // It might be good to handle other 2xx statuses if your API uses them
        } catch (err) {
            if (err.response) {
                // Handle specific error status codes
                switch (err.response.status) {
                    case 400:
                        setError("Fill the details");
                        break;
                    case 401:
                        setError("Invalid Password");
                        break;
                    case 404:
                        setError("User Does Not Exist");
                        break;
                    case 405:
                        setError("Invalid Method");
                        break;
                    case 500:
                        setError(err.response.data.err || "Server error occurred");
                        break;
                    default:
                        setError("An unexpected error occurred");
                }
            } else if (err.request) {
                setError("No response from server. Please check your connection.");
            } else {
                setError("An unexpected error occurred. Please try again.");
            }
            console.error("Login error:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h2>Login</h2>
                <p>Welcome back! <br/> Please enter your credentials.</p>
                <form onSubmit={handleSubmit} noValidate>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            autoComplete="email"
                            disabled={loading}
                            placeholder="Enter your email"
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            autoComplete="current-password"
                            disabled={loading}
                            placeholder="Enter your password"
                        />
                    </div>

                    {error && <div className="message error-message">{error}</div>}
                    {success && <div className="message success-message">{success}</div>}

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>
                <div className="login-footer">
                    <a href="/forgot-password">Forgot Password?</a>
                    <span> | </span>
                    <a href="/register">Don't have an account?</a>
                </div>
            </div>
        </div>
    );
};

export default Login;
