import React, { useState, useEffect, useCallback } from 'react';
// Corrected import path for CreateEventScreen.js
import CreateEventScreen from './CreateEventScreen.js';

const EventsFeedScreen = ({ onLogout }) => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showCreateEventForm, setShowCreateEventForm] = useState(false);
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    const [isCreateHovered, setIsCreateHovered] = useState(false);
    const [hoveredParticipateButton, setHoveredParticipateButton] = useState(null);
    const [hoveredEventCard, setHoveredEventCard] = useState(null);

    const styles = {
        container: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #d5affbff 0%, #1f2937 100%)',
            fontFamily: 'Inter, sans-serif',
            padding: '30px 15px',
            boxSizing: 'border-box',
            color: '#f9fafb',
            flexGrow: 1,
        },
        header: {
            width: '100%',
            maxWidth: '900px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '40px',
            padding: '25px',
            backgroundColor: '#1f2937',
            borderRadius: '16px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.4)',
            textAlign: 'center',
            border: '1px solid #374151',
            '@media (min-width: 768px)': {
                flexDirection: 'row',
                textAlign: 'left',
            }
        },
        heading: {
            fontSize: '2.8em',
            fontWeight: '700',
            color: '#a78bfa',
            margin: 0,
            lineHeight: '1.2',
        },
        buttonGroup: {
            display: 'flex',
            gap: '15px',
            flexWrap: 'wrap',
            justifyContent: 'center',
            '@media (min-width: 768px)': {
                justifyContent: 'flex-end',
            }
        },
        baseButton: {
            padding: '12px 25px',
            border: 'none',
            borderRadius: '10px',
            fontSize: '1.1em',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease',
            boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
            minWidth: '140px',
        },
        createEventButton: {
            background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
            color: 'white',
        },
        createEventButtonHover: {
            background: 'linear-gradient(to right, #2563eb, #7c3aed)',
            transform: 'translateY(-3px)',
            boxShadow: '0 6px 15px rgba(0, 0, 0, 0.3)',
        },
        eventList: {
            width: '100%',
            maxWidth: '900px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '30px',
        },
        eventCard: {
            backgroundColor: '#1f2937',
            borderRadius: '16px',
            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)',
            padding: '30px',
            border: '1px solid #374151',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        },
        eventCardHover: {
            transform: 'translateY(-5px)',
            boxShadow: '0 12px 30px rgba(0, 0, 0, 0.4)',
        },
        eventTitle: {
            fontSize: '1.6em',
            fontWeight: '700',
            color: '#a78bfa',
            marginBottom: '10px',
            lineHeight: '1.3',
        },
        eventDetails: {
            fontSize: '1.05em',
            color: '#e0e0e0',
            marginBottom: '10px',
            lineHeight: '1.5',
        },
        eventDetailItem: {
            marginBottom: '5px',
        },
        eventDescription: {
            fontSize: '1em',
            color: '#cccccc',
            marginTop: '15px',
            marginBottom: '20px',
            lineHeight: '1.6',
            borderTop: '1px solid #4b5563',
            paddingTop: '15px',
        },
        participationButtons: {
            display: 'flex',
            gap: '10px',
            marginTop: '15px',
            borderTop: '1px solid #4b5563',
            paddingTop: '15px',
        },
        participateButton: {
            flex: 1,
            padding: '10px 15px',
            border: '1px solid #60a5fa',
            borderRadius: '8px',
            fontSize: '0.95em',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            color: '#f9fafb',
            backgroundColor: 'transparent',
        },
        interestedButton: {
            borderColor: '#60a5fa',
            color: '#60a5fa',
        },
        interestedButtonHover: {
            backgroundColor: '#60a5fa',
            color: '#1f2937',
        },
        goingButton: {
            borderColor: '#22c55e',
            color: '#22c55e',
        },
        goingButtonHover: {
            backgroundColor: '#22c55e',
            color: '#1f2937',
        },
        activeInterested: {
            backgroundColor: '#60a5fa',
            color: '#1f2937',
            borderColor: '#60a5fa',
        },
        activeGoing: {
            backgroundColor: '#22c55e',
            color: '#1f2937',
            borderColor: '#22c55e',
        },
        buttonCount: {
            marginLeft: '5px',
            fontSize: '0.9em',
            fontWeight: 'bold',
            color: 'inherit',
        },
        message: {
            fontSize: '1.4em',
            color: '#f9fafb',
            textAlign: 'center',
            marginTop: '50px',
            padding: '20px',
            backgroundColor: '#1f2937',
            borderRadius: '10px',
            boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
            maxWidth: '600px',
            margin: '50px auto 0 auto',
            border: '1px solid #374151',
        },
        errorMessage: {
            color: '#ef4444',
            fontWeight: 'bold',
        },
    };

    const fetchEvents = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const token = localStorage.getItem('userToken');
            if (!token) {
                setError('Not authenticated. Please log in.');
                setLoading(false);
                onLogout();
                return;
            }

            const response = await fetch('http://localhost:5000/api/events', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
            });

            if (!response.ok) {
                if (response.status === 401 || response.status === 403) {
                    setError('Session expired or unauthorized. Please log in again.');
                    onLogout();
                    return;
                }
                throw new Error('Failed to fetch events');
            }

            const data = await response.json();
            setEvents(data);
        } catch (err) {
            console.error('Error fetching events:', err);
            setError('Failed to load events. Please ensure the backend is running and you are logged in.');
        } finally {
            setLoading(false);
        }
    }, [onLogout]);

    useEffect(() => {
        fetchEvents();
    }, [fetchEvents, refreshTrigger]);

    const handleEventCreated = () => {
        setShowCreateEventForm(false);
        setRefreshTrigger(prev => prev + 1);
    };

    const handleCancelCreateEvent = () => {
        setShowCreateEventForm(false);
    };

    const handleParticipate = async (eventId, status) => {
        try {
            const token = localStorage.getItem('userToken');
            if (!token) {
                setError('Not authenticated. Please log in to participate.');
                onLogout();
                return;
            }

            const response = await fetch(`http://localhost:5000/api/events/${eventId}/participate`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.msg || 'Failed to update participation.');
            }

            setRefreshTrigger(prev => prev + 1);

        } catch (err) {
            console.error('Error participating in event:', err.message);
            setError(err.message || 'Could not record participation.');
        }
    };


    if (showCreateEventForm) {
        return <CreateEventScreen onEventSuccess={handleEventCreated} onCancel={handleCancelCreateEvent} onLogout={onLogout} />;
    }

    if (loading) {
        return (
            <div style={styles.container}>
                <p style={styles.message}>Loading events...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div style={styles.container}>
                <p style={{ ...styles.message, ...styles.errorMessage }}>{error}</p>
            </div>
        );
    }

    return (
        <>
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css" xintegrity="sha512-1ycn6IcaQQ40h8bU3bza7ryWwF6xSY/OLfI1BtxdyHMK1k/chF10XQDdC5u10881/KjLwD/X1Qv6VfF6r/N6zQ==" crossOrigin="anonymous" referrerPolicy="no-referrer" />
            <div style={styles.container}>
                <div style={styles.header}>
                    <h1 style={styles.heading}>Upcoming Events</h1>
                    <div style={styles.buttonGroup}>
                        <button
                            style={{ ...styles.baseButton, ...styles.createEventButton, ...(isCreateHovered ? styles.createEventButtonHover : null) }}
                            onMouseEnter={() => setIsCreateHovered(true)}
                            onMouseLeave={() => setIsCreateHovered(false)}
                            onClick={() => setShowCreateEventForm(true)}
                        >
                            Create Event
                        </button>
                    </div>
                </div>
                <div style={styles.eventList}>
                    {events.length > 0 ? (
                        events.map((event) => (
                            <div
                                key={event._id}
                                style={{ ...styles.eventCard, ...(hoveredEventCard === event._id ? styles.eventCardHover : {}) }}
                                onMouseEnter={() => setHoveredEventCard(event._id)}
                                onMouseLeave={() => setHoveredEventCard(null)}
                            >
                                <h2 style={styles.eventTitle}>{event.title}</h2>
                                <p style={styles.eventDetails}>
                                    <strong>Date:</strong> {new Date(event.date).toLocaleDateString()}
                                </p>
                                <p style={styles.eventDetails}>
                                    <strong>Location:</strong> {event.location}
                                </p>
                                <p style={styles.eventDetails}>
                                    <strong>Organizer:</strong> {event.organizer}
                                </p>
                                {event.description && (
                                    <p style={styles.eventDescription}>{event.description}</p>
                                )}

                                <div style={styles.participationButtons}>
                                    <button
                                        onClick={() => handleParticipate(event._id, 'interested')}
                                        onMouseEnter={() => setHoveredParticipateButton(`${event._id}-interested`)}
                                        onMouseLeave={() => setHoveredParticipateButton(null)}
                                        style={{
                                            ...styles.participateButton,
                                            ...styles.interestedButton,
                                            ...(event.currentUserStatus === 'interested' && styles.activeInterested),
                                            ...(hoveredParticipateButton === `${event._id}-interested` ? styles.interestedButtonHover : {})
                                        }}
                                    >
                                        <i className="fas fa-star"></i> Interested
                                        {event.interestedCount > 0 && <span style={styles.buttonCount}>{event.interestedCount}</span>}
                                    </button>
                                    <button
                                        onClick={() => handleParticipate(event._id, 'going')}
                                        onMouseEnter={() => setHoveredParticipateButton(`${event._id}-going`)}
                                        onMouseLeave={() => setHoveredParticipateButton(null)}
                                        style={{
                                            ...styles.participateButton,
                                            ...styles.goingButton,
                                            ...(event.currentUserStatus === 'going' && styles.activeGoing),
                                            ...(hoveredParticipateButton === `${event._id}-going` ? styles.goingButtonHover : {})
                                        }}
                                    >
                                        <i className="fas fa-check-circle"></i> Going
                                        {event.goingCount > 0 && <span style={styles.buttonCount}>{event.goingCount}</span>}
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p style={{ ...styles.message, gridColumn: '1 / -1' }}>No upcoming events found. Create the first one!</p>
                    )}
                </div>
            </div>
        </>
    );
};

export default EventsFeedScreen;
