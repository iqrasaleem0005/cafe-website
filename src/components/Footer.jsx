import React from 'react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: '#2C1810', color: '#FFF8E1', padding: '4rem 0 2rem' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
                <div>
                    <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.8rem', marginBottom: '1.5rem', color: '#D4AF37' }}>The Cosy Grid</h3>
                    <p style={{ fontSize: '0.9rem', opacity: 0.8, lineHeight: '1.8' }}>
                        Providing a premium café experience with a focus on quality, comfort, and community. Visit us to find your perfect spot in the grid.
                    </p>
                </div>
                <div>
                    <h4 style={{ marginBottom: '1.5rem', borderBottom: '1px solid #5D4037', pb: '0.5rem', display: 'inline-block' }}>Quick Links</h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">Our Story</a></li>
                        <li><a href="#menu">Menu</a></li>
                        <li><a href="#booking">Reservations</a></li>
                    </ul>
                </div>
                <div>
                    <h4 style={{ marginBottom: '1.5rem', borderBottom: '1px solid #5D4037', pb: '0.5rem', display: 'inline-block' }}>Contact</h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.9rem' }}>
                        <li>123 Artisan Street, Gourmet District</li>
                        <li>+1 (234) 567-8901</li>
                        <li>hello@thecosygrid.com</li>
                    </ul>
                </div>
                <div>
                    <h4 style={{ marginBottom: '1.5rem', borderBottom: '1px solid #5D4037', pb: '0.5rem', display: 'inline-block' }}>Newsletter</h4>
                    <p style={{ fontSize: '0.9rem', marginBottom: '1rem', opacity: 0.8 }}>Get the latest updates on our seasonal blends and events.</p>
                    <div style={{ display: 'flex' }}>
                        <input
                            type="email"
                            placeholder="Email address"
                            style={{
                                padding: '0.6rem',
                                borderRadius: '5px 0 0 5px',
                                border: 'none',
                                marginBottom: 0,
                                flex: 1
                            }}
                        />
                        <button
                            className="btn btn-primary"
                            style={{
                                borderRadius: '0 5px 5px 0',
                                padding: '0 1rem',
                                backgroundColor: '#D4AF37'
                            }}
                        >
                            Join
                        </button>
                    </div>
                </div>
            </div>

            <div style={{ textAlign: 'center', borderTop: '1px solid #3E2723', pt: '2rem', padding: '2rem 1rem 0' }}>
                <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>
                    &copy; 2024 The Cosy Grid. All rights reserved. Designed for excellence.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
