import React, { useState } from 'react';

// Define styles using CSS-in-JS for a sleek, dark, and modern look
const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        // Background color for the page body will be set by App.js's main container
        fontFamily: 'Inter, sans-serif',
    },
    loginBox: {
        width: '100%',
        maxWidth: '450px', // Adjusted to a smaller width for the login form
        padding: '40px',
        backgroundColor: '#1f2937', // Darker gray for the form background
        borderRadius: '12px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.2)', // Darker, more pronounced shadow
        border: '1px solid #374151', // Subtle dark border
        color: '#f9fafb', // White text color
    },
    heading: {
        textAlign: 'center',
        marginBottom: '10px', // Reduced margin for subtitle
        fontSize: '2rem', // Equivalent to text-3xl
        fontWeight: '800', // Equivalent to font-extrabold
        color: '#a78bfa', // Light purple for heading (purple-400 equivalent)
    },
    subtitle: {
        textAlign: 'center',
        marginBottom: '30px', // Increased margin after subtitle
        fontSize: '0.875rem', // text-sm
        color: '#9ca3af', // gray-400
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px', // Space between form groups
    },
    input: {
        width: '100%',
        padding: '12px',
        backgroundColor: '#374151', // Dark input background
        border: '1px solid #4b5563', // Darker input border
        borderRadius: '8px',
        boxSizing: 'border-box',
        fontSize: '16px',
        color: '#f9fafb', // White text
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
        display: 'flex',
        alignItems: 'center', // Align icon and input
    },
    inputIcon: {
        marginRight: '10px', // Space between icon and input
        color: '#9ca3af', // Icon color
    },
    inputField: {
        flexGrow: 1, // Make input field take remaining space
        backgroundColor: 'transparent',
        border: 'none',
        outline: 'none',
        color: '#f9fafb',
        // Placeholder text color, often handled by CSS pseudo-elements or input prop
        '::placeholder': {
            color: '#9ca3af',
        },
    },
    inputFocus: {
        borderColor: '#8b5cf6', // Purple border on focus
        outline: 'none',
        boxShadow: '0 0 0 2px rgba(139, 92, 246, 0.5)', // Purple glow on focus
    },
    button: {
        width: '100%',
        padding: '14px',
        background: 'linear-gradient(to right, #8b5cf6, #c084fc)', // Purple to Light Purple gradient
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '17px',
        fontWeight: 'bold',
        cursor: 'pointer',
        transition: 'background 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease',
        boxShadow: '0 4px 10px rgba(139, 92, 246, 0.3)', // Shadow matching gradient
    },
    buttonHover: {
        background: 'linear-gradient(to right, #7c3aed, #a78bfa)', // Darker gradient on hover
        transform: 'translateY(-2px) scale(1.02)', // Slightly move up and grow
        boxShadow: '0 6px 12px rgba(139, 92, 246, 0.4)',
    },
    orDivider: {
        textAlign: 'center',
        margin: '25px 0',
        color: '#9ca3af',
        position: 'relative',
    },
    orLine: {
        position: 'absolute',
        left: '0',
        right: '0',
        top: '50%',
        height: '1px',
        backgroundColor: '#4b5563',
        zIndex: 0,
    },
    orText: {
        backgroundColor: '#1f2937', // Match box background
        padding: '0 10px',
        position: 'relative',
        zIndex: 1,
    },
    googleButton: {
        width: '100%',
        padding: '12px',
        backgroundColor: '#4285F4', // Google blue
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '16px',
        fontWeight: 'bold',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        transition: 'background-color 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease',
        boxShadow: '0 4px 10px rgba(66, 133, 244, 0.3)',
    },
    googleButtonHover: {
        backgroundColor: '#357ae8', // Darker Google blue on hover
        transform: 'translateY(-2px) scale(1.02)',
        boxShadow: '0 6px 12px rgba(66, 133, 244, 0.4)',
    },
    googleIcon: {
        fontSize: '20px',
        // White is default for Google icon in Font Awesome
    },
    switchText: {
        textAlign: 'center',
        marginTop: '30px', // Adjusted margin
        fontSize: '14px',
        color: '#9ca3af',
    },
    switchLink: {
        color: '#60a5fa', // Light blue link (consistent with Register)
        textDecoration: 'none',
        cursor: 'pointer',
        fontWeight: 'bold',
        marginLeft: '5px',
        transition: 'color 0.3s ease, text-decoration 0.3s ease',
    },
    switchLinkHover: {
        color: '#93c5fd', // Lighter blue on hover
        textDecoration: 'underline',
    },
    error: {
        color: '#ef4444', // Red error message
        textAlign: 'center',
        marginBottom: '15px',
        fontSize: '14px',
    },
};

// Now receives onLoginSuccess prop from App.js
const Login = ({ onSwitchToRegister, onLoginSuccess }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isHovered, setIsHovered] = useState(false);
    const [isEmailFocused, setIsEmailFocused] = useState(false);
    const [isPasswordFocused, setIsPasswordFocused] = useState(false);
    const [isGoogleHovered, setIsGoogleHovered] = useState(false); // New hover state for Google button

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (!email || !password) {
            setError('Email and password cannot be empty.');
            setLoading(false);
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                console.log('Login successful:', data);
                localStorage.setItem('userToken', data.token);
                localStorage.setItem('userEmail', data.user.email);
                localStorage.setItem('userName', data.user.name);

                // Call the onLoginSuccess function passed from App.js to update the app's state
                setTimeout(() => onLoginSuccess(), 2000); // Simulate network delay / show success
            } else {
                setError(data.msg || 'Login failed. Please check your credentials.');
            }
        } catch (err) {
            console.error('Network error during login:', err);
            setError('Could not connect to the server. Please ensure the backend is running.');
        } finally {
            setLoading(false);
        }
    };

    // Placeholder for Google login (no actual functionality yet)
    const handleGoogleLogin = () => {
        // Use a message box instead of alert()
        console.log('Google Login clicked (functionality not yet implemented!)');
        // In a real app, this would redirect to Google's OAuth consent screen
    };

    return (
        // Note: The Font Awesome CDN link should ideally be in index.html's <head>
        // for better practice, but including here for immediate visibility.
        // <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css" />

        <div style={styles.container}>
            <div style={styles.loginBox}>
                {/* Optional: Placeholder for a logo/icon at the top */}
                {/* <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                    <i className="fas fa-fingerprint text-purple-400 text-4xl"></i>
                </div> */}
                <h2 style={styles.heading}>Welcome Back</h2>
                <p style={styles.subtitle}>
                    Don't have an account yet?{' '}
                    <span
                        style={{ ...styles.switchLink, marginLeft: '0' }} // No left margin here, part of subtitle
                        onClick={onSwitchToRegister}
                        onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
                        onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
                    >
                        Sign up
                    </span>
                </p>
                {error && <p style={styles.error}>{error}</p>}
                <form style={styles.form} onSubmit={handleSubmit}>
                    <div style={{ ...styles.input, ...(isEmailFocused ? styles.inputFocus : null) }}>
                        <i className="fas fa-envelope" style={styles.inputIcon}></i>
                        <input
                            type="email"
                            placeholder="email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onFocus={() => setIsEmailFocused(true)}
                            onBlur={() => setIsEmailFocused(false)}
                            style={styles.inputField}
                            required
                            disabled={loading}
                        />
                    </div>
                    <div style={{ ...styles.input, ...(isPasswordFocused ? styles.inputFocus : null) }}>
                        <i className="fas fa-lock" style={styles.inputIcon}></i>
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onFocus={() => setIsPasswordFocused(true)}
                            onBlur={() => setIsPasswordFocused(false)}
                            style={styles.inputField}
                            required
                            disabled={loading}
                        />
                    </div>
                    <button
                        type="submit"
                        style={{ ...styles.button, ...(isHovered ? styles.buttonHover : null) }}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        disabled={loading}
                    >
                        {loading ? 'Logging In...' : 'Login'}
                    </button>
                </form>

                <div style={styles.orDivider}>
                    <div style={styles.orLine}></div>
                    <span style={styles.orText}>OR</span>
                </div>

                {/* NEW: Single "Login with Google" button */}
                <button
                    onClick={handleGoogleLogin} // Call placeholder function
                    style={{ ...styles.googleButton, ...(isGoogleHovered ? styles.googleButtonHover : null) }}
                    onMouseEnter={() => setIsGoogleHovered(true)}
                    onMouseLeave={() => setIsGoogleHovered(false)}
                    disabled={loading}
                >
                    <i className="fab fa-google" style={styles.googleIcon}></i>
                    <span>Login with Google</span>
                </button>

                {/* The switch text remains */}
                <p style={styles.switchText}>
                    Don't have an account?
                    <span
                        style={styles.switchLink}
                        onClick={onSwitchToRegister}
                        onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
                        onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
                    >
                        Register here
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Login;
