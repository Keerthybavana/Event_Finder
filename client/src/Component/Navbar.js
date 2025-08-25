import React, { useState } from 'react';

const Navbar = ({ isLoggedIn, userName, onLogout }) => {
    const [isLogoutHovered, setIsLogoutHovered] = useState(false);

    // Inline styles for the Navbar component, now matching the dark theme
    const styles = {
        navbarContainer: {
            width: '100%',
            // Using a subtle gradient from the login theme for a consistent, modern look
            background: 'linear-gradient(90deg, #1f2937 0%, #374151 100%)', // Dark gradient
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)', // Enhanced shadow for depth
            padding: '18px 40px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: 'Inter, sans-serif',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            boxSizing: 'border-box',
        },
        brand: {
            fontSize: '2.2em',
            fontWeight: '800',
            color: '#a78bfa', // Light purple for heading, matching login theme
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
        },
        brandIcon: {
            fontSize: '1.2em',
        },
        navLinks: {
            display: 'flex',
            alignItems: 'center',
            gap: '25px',
        },
        userNameDisplay: {
            fontSize: '1.2em',
            fontWeight: '600',
            color: '#f9fafb', // White text for logged-in user's name
        },
        logoutButton: {
            padding: '10px 22px',
            border: '2px solid #a78bfa', // Purple border
            borderRadius: '25px',
            backgroundColor: 'transparent',
            color: '#a78bfa', // Purple text
            fontSize: '1.05em',
            fontWeight: '700',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease, color 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease',
            boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
        },
        // Hover styles for the logout button
        logoutButtonHover: {
            backgroundColor: '#a78bfa', // Purple background on hover
            color: '#1f2937', // Dark text on hover
            transform: 'translateY(-3px) scale(1.02)',
            boxShadow: '0 6px 12px rgba(0, 0, 0, 0.25)',
        }
    };

    return (
        <nav style={styles.navbarContainer}>
            {/* Brand name/logo for EVENT FINDER */}
            <div style={styles.brand}>
                <span style={styles.brandIcon} role="img" aria-label="magnifying glass">🔍</span>
                EVENT FINDER
            </div>

            {/* Render user info and logout button only if logged in */}
            {isLoggedIn && (
                <div style={styles.navLinks}>
                    {/* Display the logged-in user's name */}
                    <span style={styles.userNameDisplay}>Hello, {userName || 'User'}</span>
                    {/* Logout button with hover effects */}
                    <button
                        onClick={onLogout}
                        onMouseEnter={() => setIsLogoutHovered(true)}
                        onMouseLeave={() => setIsLogoutHovered(false)}
                        style={{
                            ...styles.logoutButton,
                            ...(isLogoutHovered ? styles.logoutButtonHover : {})
                        }}
                    >
                        Logout
                    </button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
