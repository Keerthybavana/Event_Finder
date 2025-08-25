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
    registerBox: {
        width: '100%',
        maxWidth: '450px', // Adjusted to a smaller width for the registration form
        padding: '40px',
        backgroundColor: '#1f2937', // Darker gray for the form background
        borderRadius: '12px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.2)', // Darker, more pronounced shadow
        border: '1px solid #374151', // Subtle dark border
        color: '#f9fafb', // White text color
    },
    heading: {
        textAlign: 'center',
        marginBottom: '30px',
        fontSize: '2rem', // Equivalent to text-3xl
        fontWeight: '800', // Equivalent to font-extrabold
        color: '#60a5fa', // Light blue for heading (blue-400 equivalent)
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
    },
    inputFocus: {
        borderColor: '#3b82f6', // Blue border on focus
        outline: 'none',
        boxShadow: '0 0 0 2px rgba(59, 130, 246, 0.5)', // Blue glow on focus
    },
    button: {
        width: '100%',
        padding: '14px',
        background: 'linear-gradient(to right, #3b82f6, #8b5cf6)', // Blue to Purple gradient
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '17px',
        fontWeight: 'bold',
        cursor: 'pointer',
        transition: 'background 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease',
        boxShadow: '0 4px 10px rgba(59, 130, 246, 0.3)', // Shadow matching gradient
    },
    buttonHover: {
        background: 'linear-gradient(to right, #2563eb, #7c3aed)', // Darker gradient on hover
        transform: 'translateY(-2px) scale(1.02)', // Slightly move up and grow
        boxShadow: '0 6px 12px rgba(59, 130, 246, 0.4)',
    },
    switchText: {
        textAlign: 'center',
        marginTop: '25px',
        fontSize: '14px',
        color: '#9ca3af', // Lighter gray text
    },
    switchLink: {
        color: '#60a5fa', // Light blue link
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
    success: {
        color: '#22c55e', // Green success message
        textAlign: 'center',
        marginBottom: '15px',
        fontSize: '14px',
    },
    // Placeholder for input focus state management
    // In React, this is often handled by adding/removing a class or dynamically applying styles
    // We'll manage this with state and merge styles
};

const Register = ({ onSwitchToLogin }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isHovered, setIsHovered] = useState(false);
    const [isNameFocused, setIsNameFocused] = useState(false);
    const [isEmailFocused, setIsEmailFocused ]= useState(false);
    const [isPasswordFocused, setIsPasswordFocused] = useState(false);

    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMsg('');
        setLoading(true);

        if (!name || !email || !password) {
            setError('All fields are required.');
            setLoading(false);
            return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters long.');
            setLoading(false);
            return;
        }
        if (!/\S+@\S+\.\S+/.test(email)) {
            setError('Please enter a valid email address.');
            setLoading(false);
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                console.log('Registration successful:', data);
                setSuccessMsg('Registration successful! Redirecting to login...');
                // Optionally save token here if needed for direct login flow (App component will handle it)
                if (data.token) {
                    localStorage.setItem('token', data.token);
                }
                setTimeout(() => {
                    onSwitchToLogin(); // Call the prop function to switch views
                }, 2000);
            } else {
                setError(data.msg || 'Registration failed. Please try again.');
            }
        } catch (err) {
            console.error('Network error during registration:', err);
            setError('Could not connect to the server. Please ensure the backend is running.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.registerBox}>
                
                <h2 style={styles.heading}>Join the Feed</h2>
                {error && <p style={styles.error}>{error}</p>}
                {successMsg && <p style={styles.success}>{successMsg}</p>}
                <form style={styles.form} onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onFocus={() => setIsNameFocused(true)}
                        onBlur={() => setIsNameFocused(false)}
                        style={{ ...styles.input, ...(isNameFocused ? styles.inputFocus : null) }}
                        required
                        disabled={loading}
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onFocus={() => setIsEmailFocused(true)}
                        onBlur={() => setIsEmailFocused(false)}
                        style={{ ...styles.input, ...(isEmailFocused ? styles.inputFocus : null) }}
                        required
                        disabled={loading}
                    />
                    <input
                        type="password"
                        placeholder="Password (min. 6 characters)"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onFocus={() => setIsPasswordFocused(true)}
                        onBlur={() => setIsPasswordFocused(false)}
                        style={{ ...styles.input, ...(isPasswordFocused ? styles.inputFocus : null) }}
                        required
                        disabled={loading}
                    />
                    <button
                        type="submit"
                        style={{ ...styles.button, ...(isHovered ? styles.buttonHover : null) }}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        disabled={loading}
                    >
                        {loading ? 'Signing Up...' : 'Sign Up'}
                    </button>
                </form>
                <p style={styles.switchText}>
                    Already have an account?
                    <span
                        style={styles.switchLink}
                        onClick={onSwitchToLogin}
                        onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
                        onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
                    >
                        Login here
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Register;
