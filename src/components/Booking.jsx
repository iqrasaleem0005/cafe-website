import React, { useState } from 'react';

const Booking = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        date: '',
        time: '',
        guests: '2'
    });
    const [status, setStatus] = useState({ type: '', message: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Basic Validation
        if (!formData.name || !formData.phone || !formData.date || !formData.time) {
            setStatus({ type: 'error', message: 'Please fill in all fields.' });
            return;
        }

        // Simulate submission
        setStatus({ type: 'loading', message: 'Processing your request...' });

        setTimeout(() => {
            setStatus({
                type: 'success',
                message: `Thank you, ${formData.name}! Your table for ${formData.guests} has been requested for ${formData.date} at ${formData.time}. We will call you at ${formData.phone} shortly.`
            });
            setFormData({ name: '', phone: '', date: '', time: '', guests: '2' });
        }, 1500);
    };

    return (
        <div className="container" style={{ maxWidth: '700px' }}>
            <h2 className="section-title" style={{ color: '#FFFFFF' }}>Book Your Table</h2>
            <div style={{ backgroundColor: '#FFFFFF', padding: '3rem', borderRadius: '20px', color: '#333' }}>
                {status.type === 'success' ? (
                    <div style={{ textAlign: 'center', padding: '2rem' }}>
                        <i className="fas fa-check-circle" style={{ fontSize: '4rem', color: '#2ecc71', marginBottom: '1.5rem' }}></i>
                        <h3 style={{ marginBottom: '1rem' }}>Booking Confirmed!</h3>
                        <p>{status.message}</p>
                        <button
                            onClick={() => setStatus({ type: '', message: '' })}
                            className="btn btn-primary"
                            style={{ marginTop: '2rem' }}
                        >
                            Book Another Table
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="+1 234 567 890"
                                />
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Date</label>
                                <input
                                    type="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Time</label>
                                <input
                                    type="time"
                                    name="time"
                                    value={formData.time}
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Guests</label>
                                <select name="guests" value={formData.guests} onChange={handleChange}>
                                    <option value="1">1 Person</option>
                                    <option value="2">2 People</option>
                                    <option value="3">3 People</option>
                                    <option value="4">4 People</option>
                                    <option value="5+">5+ People</option>
                                </select>
                            </div>
                        </div>

                        {status.type === 'error' && (
                            <p style={{ color: '#e74c3c', marginTop: '1rem', fontWeight: '600' }}>{status.message}</p>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ width: '100%', marginTop: '2rem', height: '50px' }}
                            disabled={status.type === 'loading'}
                        >
                            {status.type === 'loading' ? 'Processing...' : 'Confirm Reservation'}
                        </button>
                    </form>
                )}
            </div>

            <style>{`
                @media (max-width: 600px) {
                    form > div { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </div>
    );
};

export default Booking;
