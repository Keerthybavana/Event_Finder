import React, { useEffect } from 'react';

// Styling for the splash screen
const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column', // Align items vertically
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#1a202c', // Dark background for contrast
        color: '#edf2f7', // Light text color
        fontFamily: 'Inter, sans-serif',
        fontSize: '2em',
        fontWeight: 'bold',
    },
    logo: {
        fontSize: '3em', // Larger font for a prominent logo/text
        marginBottom: '20px',
        color: '#4299e1', // A distinct color for the logo
    },
    loadingText: {
        fontSize: '0.6em', // Smaller text for "Loading..."
        color: '#a0aec0',
    }
};

const SplashScreen = ({ onFinish }) => {
    useEffect(() => {
        // Set a timer to call onFinish after 5 seconds
        const timer = setTimeout(() => {
            onFinish(); // Call the function passed from App.js to signal completion
        }, 5000); // Corrected to 5000 milliseconds = 5 seconds

        // Cleanup the timer if the component unmounts before the timer finishes
        return () => clearTimeout(timer);
    }, [onFinish]);

    return (
        <div style={styles.container}>
            <div style={styles.logo}>
                Welcome to EVENT FINDER !!
            </div>
            <p style={styles.loadingText}>Your Events Hub</p>
        </div>
    );
};

export default SplashScreen;
