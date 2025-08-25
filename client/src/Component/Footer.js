import React, { useState, useEffect } from "react"; // Import useState and useEffect
import insta from '../Images/insta.jpg'; // Ensure this path is correct
import fb from '../Images/fb.jpg'; // Ensure this path is correct
import Twitter from '../Images/Twitter-Symbol.png'; // Ensure this path is correct

const styles = {
    footer: {
        backgroundColor: '#1f2937', // Dark background
        color: 'white',
        paddingTop: '3rem', // Equivalent to Bootstrap pt-5
        fontFamily: 'Inter, sans-serif',
        width: '100%',
        boxSizing: 'border-box', // Ensure padding is included in width
    },
    container: {
        maxWidth: '1200px', // Adjusted max-width for better content spread
        margin: '0 auto', // Center the container
        paddingLeft: '10px',
        paddingRight: '10px',
        boxSizing: 'border-box',
    },
    row: {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between', // Distribute columns with space in between
        textAlign: 'left',
        alignItems: 'flex-start', // Align items to the top
        margin: '0 -15px', // Counteract column padding
    },
    // Base column style, width will be dynamically set
    columnBase: {
        paddingLeft: '15px',
        paddingRight: '15px',
        marginBottom: '2px', // Default margin-bottom for stacking on small screens
        boxSizing: 'border-box',
    },

    // Brand Info Styles
    brandHeading: {
        color: 'lavender', // Specific color from user's request
        fontSize: '2em',
        marginBottom: '10px',
        marginTop: '0.5rem',
    },
    brandDescription: {
        color: 'lightgray',
        fontSize: '0.95em',
        lineHeight: '1.6',
        padding: '0 15px 0 0', // Adjusted padding to align with image
    },

    // Section Headings (Quick Links, Contact Us, Address)
    sectionHeading: {
        fontWeight: 'bold',
        fontSize: '1.2em',
        marginBottom: '1rem',
        color: 'lightgray',
        marginTop: '0',
    },
    listUnstyled: {
        listStyle: 'none',
        paddingLeft: '0',
        margin: '0',
    },
    link: {
        color: 'white',
        textDecoration: 'none',
        transition: 'color 0.2s ease',
        '&:hover': { // These will still be placeholder but good to keep for reference
            color: '#c084fc',
        },
    },
    contactList: {
        listStyle: 'none',
        paddingLeft: '0',
        margin: '0',
        color: 'lightgray',
    },
    socialIconsContainer: {
        display: 'flex',
        gap: '10px',
        marginTop: '10px',
    },
    socialIcon: {
        width: '30px',
        height: '30px',
        borderRadius: '100%',
        objectFit: 'cover',
    },
    twitterIcon: {
        width: '28px',
        height: '25px',
        borderRadius: '100%',
        objectFit: 'cover',
        marginTop: '3px',
    },
    addressText: {
        color: 'lightgray',
        lineHeight: '1.5',
    },

    // Horizontal Rule
    hr: {
        border: 'none',
        borderTop: '1px solid rgba(208, 119, 119, 0.64)',
        width: 'calc(100% - 30px)',
        margin: '2rem 15px 2rem 15px',
    },

    // Copyright Section
    copyrightSection: {
        textAlign: 'center',
        marginBottom: '1rem',
        color: 'lightgray',
        width: '100%',
        padding: '0 15px',
        boxSizing: 'border-box',
    },
    privacyLinks: {
        marginTop: '0.5rem',
        fontSize: '0.9em',
    },
    privacyLink: {
        color: 'lightgray',
        textDecoration: 'none',
        margin: '0 5px',
        transition: 'color 0.2s ease',
        '&:hover': {
            color: 'white',
        },
    },
};

const Footer = () => {
    const [isMediumScreen, setIsMediumScreen] = useState(window.innerWidth >= 768);
    const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 992);

    useEffect(() => {
        const handleResize = () => {
            setIsMediumScreen(window.innerWidth >= 768);
            setIsLargeScreen(window.innerWidth >= 992);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const getColumnWidth = (type) => {
        if (isLargeScreen) {
            if (type === 'brand') return { width: '35%' }; // Approx. 4/12
            if (type === 'nav') return { width: 'calc(65% / 3)' }; // Remaining 65% / 3
        } else if (isMediumScreen) {
            if (type === 'brand') return { width: '35%' }; // Approx. 4/12
            if (type === 'nav') return { width: 'calc(65% / 3)' }; // Remaining 65% / 3
        }
        return { width: '100%' }; // Default to full width on small screens
    };

    return (
        <footer style={styles.footer}>
            <div style={styles.container}>
                <div style={styles.row}>
                    {/* Brand Info Column - Fashonista */}
                    <div style={{...styles.columnBase, ...getColumnWidth('brand')}}>
                        <h3 style={styles.brandHeading}>Event Finder</h3>
                       <p style={styles.quotes}>
                Welcome to **Event Finder**, where memorable experiences begin. <br />
                Discover, connect, and celebrate moments that matter.<br />
                Find your next adventure. Be unforgettable with <span style={styles.companyName}>Nocorps</span>.
            </p>
                    </div>

                    {/* Quick Links Column */}
                    <div style={{...styles.columnBase, ...getColumnWidth('nav')}}>
                        <h5 style={styles.sectionHeading}>Quick Links</h5>
                        <ul style={styles.listUnstyled}>
                            <li><a href="#Home" style={styles.link}>Home</a></li>
                            <li><a href="#About" style={styles.link}>About</a></li>
                            <li><a href="#Products" style={styles.link}>Products</a></li>
                            <li><a href="#FAQ" style={styles.link}>FAQ</a></li>
                        </ul>
                    </div>

                    {/* Contact Us Column */}
                    <div style={{...styles.columnBase, ...getColumnWidth('nav')}}>
                        <h5 style={styles.sectionHeading}>Contact Us</h5>
                        <ul style={styles.contactList}>
                            
                            <li>nocorps@gmail.com</li>
                            <div style={styles.socialIconsContainer}>
                                <img src={insta} alt="Instagram" style={styles.socialIcon} />
                                <img src={fb} alt="Facebook" style={styles.socialIcon} />
                                <img src={Twitter} alt="Twitter" style={styles.twitterIcon} />
                            </div>
                        </ul>
                    </div>


                    {/* Horizontal Rule (full width) */}
                    <div style={{ width: '100%' }}>
                         <hr style={styles.hr} />
                    </div>

                    {/* Copyright Section (full width) */}
                    <div style={styles.copyrightSection}>
                        <small>@ 2025 Fashonista. All Rights Reserved.</small>
                        <div style={styles.privacyLinks}>
                            <small>
                                <a href="#" style={styles.privacyLink}>Privacy Policy</a> | <a href="#" style={styles.privacyLink}>Terms and Conditions</a>
                            </small>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
