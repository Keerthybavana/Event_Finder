import React, { useState, useEffect } from 'react';
import Navbar from './Component/Navbar.js';
import Login from './Component/Login.js';
import Register from './Component/Register.js';
import SplashScreen from './Component/SplashScreen.js';
import EventsFeedScreen from './Component/EventsFeedScreen';
import Testimonials from "./Component/Footer";

function App() {
    const [showSplash, setShowSplash] = useState(true);
    const [showLogin, setShowLogin] = useState(true);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userName, setUserName] = useState('');

    useEffect(() => {
        const token = localStorage.getItem('userToken');
        const storedUserName = localStorage.getItem('userName');
        const storedUserId = localStorage.getItem('userId'); // Ensure you also get the userId

        if (token) {
            setIsLoggedIn(true);
            if (storedUserName) {
                setUserName(storedUserName);
            }
        }
    }, []);

    const handleSplashFinish = () => {
        setShowSplash(false);
    };

    const toggleLoginRegister = () => {
        setShowLogin(!showLogin);
    };

    const handleLoginSuccess = () => {
        setIsLoggedIn(true);
        const storedUserName = localStorage.getItem('userName');
        if (storedUserName) {
            setUserName(storedUserName);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('userToken');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        localStorage.removeItem('userId'); // Clear the userId on logout
        setIsLoggedIn(false);
        setUserName('');
        setShowLogin(true);
    };

    return (
        <>
            {showSplash ? (
                // ✅ Render the SplashScreen component here
                <SplashScreen onFinish={handleSplashFinish} />
            ) : (
                // Main content container. Added flex styles to manage layout with Navbar.
                <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                    {/* Render Navbar only if the user is logged in */}
                    {isLoggedIn && <Navbar isLoggedIn={isLoggedIn} userName={userName} onLogout={handleLogout} />}

                    {/* This div will contain the main screens and take up remaining vertical space */}
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                        {isLoggedIn ? (
                            <EventsFeedScreen onLogout={handleLogout} /> // Pass onLogout to EventsFeedScreen
                        ) : (
                            showLogin ? (
                                <Login onSwitchToRegister={toggleLoginRegister} onLoginSuccess={handleLoginSuccess} />
                            ) : (
                                <Register onSwitchToLogin={toggleLoginRegister} />
                            )
                        )}
                    </div>
                    {/* Testimonials (Footer) is always rendered at the bottom */}
                    <Testimonials />
                </div>
            )}
        </>
    );
}

export default App;