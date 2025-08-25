import React, { useState } from 'react';

const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f0f2f5',
        fontFamily: 'Inter, sans-serif',
        padding: '20px',
    },
    eventBox: { // Renamed from postBox
        width: '100%',
        maxWidth: '600px',
        padding: '40px',
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)',
    },
    heading: {
        textAlign: 'center',
        marginBottom: '30px',
        color: '#333',
        fontSize: '2em',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
    },
    input: {
        width: '100%',
        padding: '12px',
        marginBottom: '20px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        boxSizing: 'border-box',
        fontSize: '16px',
        transition: 'border-color 0.3s ease',
    },
    textarea: {
        width: '100%',
        padding: '12px',
        marginBottom: '20px',
        border: '1px solid #ddd',
        minHeight: '120px',
        resize: 'vertical',
        borderRadius: '8px',
        boxSizing: 'border-box',
        fontSize: '16px',
        fontFamily: 'Inter, sans-serif',
        transition: 'border-color 0.3s ease',
    },
    organizerText: { // Renamed from authorText
        fontSize: '0.9em',
        color: '#777',
        marginBottom: '20px',
        textAlign: 'left',
    },
    buttonGroup: {
        display: 'flex',
        gap: '15px',
        marginTop: '10px',
    },
    button: {
        flex: 1,
        padding: '14px',
        backgroundColor: '#28a745', // Green for Create
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '17px',
        fontWeight: 'bold',
        cursor: 'pointer',
        transition: 'background-color 0.3s ease, transform 0.2s ease',
        boxShadow: '0 4px 8px rgba(40, 167, 69, 0.2)',
    },
    cancelButton: {
        flex: 1,
        padding: '14px',
        backgroundColor: '#6c757d', // Gray for Cancel
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '17px',
        fontWeight: 'bold',
        cursor: 'pointer',
        transition: 'background-color 0.3s ease, transform 0.2s ease',
        boxShadow: '0 4px 8px rgba(108, 117, 125, 0.2)',
    },
    buttonHover: {
        transform: 'translateY(-2px)',
    },
    createButtonHover: {
        backgroundColor: '#218838',
    },
    cancelButtonHover: {
        backgroundColor: '#5a6268',
    },
    error: {
        color: 'red',
        textAlign: 'center',
        marginBottom: '15px',
        fontSize: '14px',
    },
    success: {
        color: 'green',
        textAlign: 'center',
        marginBottom: '15px',
        fontSize: '14px',
    }
};

// Props: onEventSuccess (called after successful event creation), onCancel (called when user cancels)
const CreateEventScreen = ({ onEventSuccess, onCancel }) => { // Renamed from CreatePostScreen
    const [title, setTitle] = useState('');
    const [date, setDate] = useState('');
    const [location, setLocation] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    // Get organizer name from localStorage (set during login)
    const organizer = localStorage.getItem('userName') || 'Anonymous'; // Renamed from author

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMsg('');
        setLoading(true);

        if (!title || !date || !location || !description) {
            setError('All fields are required.');
            setLoading(false);
            return;
        }

        try {
            const token = localStorage.getItem('userToken');
            if (!token) {
                setError('Not authenticated. Please log in again.');
                setLoading(false);
                return;
            }

            const response = await fetch('http://localhost:5000/api/events', { // API endpoint for events
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`, // Send the JWT token for authorization
                },
                body: JSON.stringify({ title, date, location, description, organizer }), // Send event data
            });

            const data = await response.json();

            if (response.ok) {
                console.log('Event created successfully:', data);
                setSuccessMsg('Event created successfully!');
                setTimeout(() => {
                    onEventSuccess(); // This should trigger a refresh and navigate back to events feed
                }, 1500);
            } else {
                setError(data.msg || 'Failed to create event. Please try again.');
            }
        } catch (err) {
            console.error('Network error creating event:', err);
            setError('Could not connect to the server. Please ensure the backend is running.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.eventBox}> {/* Renamed from postBox */}
                <h2 style={styles.heading}>Create New Event</h2>
                {error && <p style={styles.error}>{error}</p>}
                {successMsg && <p style={styles.success}>{successMsg}</p>}
                <form style={styles.form} onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Event Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        style={styles.input}
                        required
                        disabled={loading}
                    />
                    <input
                        type="date" // HTML5 date input
                        placeholder="Event Date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        style={styles.input}
                        required
                        disabled={loading}
                    />
                     <input
                        type="text"
                        placeholder="Location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        style={styles.input}
                        required
                        disabled={loading}
                    />
                    <textarea
                        placeholder="Event Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        style={styles.textarea}
                        required
                        disabled={loading}
                    ></textarea>
                    <p style={styles.organizerText}>Organizer: {organizer}</p> {/* Display organizer from local storage */}

                    <div style={styles.buttonGroup}>
                        <button
                            type="submit"
                            style={{ ...styles.button, ...(loading ? {} : styles.createButtonHover) }}
                            onMouseEnter={() => !loading && (styles.buttonHover = styles.createButtonHover)}
                            onMouseLeave={() => styles.buttonHover = {}}
                            disabled={loading}
                        >
                            {loading ? 'Creating...' : 'Create Event'}
                        </button>
                        <button
                            type="button"
                            style={{ ...styles.cancelButton, ...(loading ? {} : styles.cancelButtonHover) }}
                            onMouseEnter={() => !loading && (styles.buttonHover = styles.cancelButtonHover)}
                            onMouseLeave={() => styles.buttonHover = {}}
                            onClick={onCancel}
                            disabled={loading}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateEventScreen;
