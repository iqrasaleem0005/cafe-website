import React from 'react';

const Hero = () => {
    const heroSectionStyles = {
        height: '100vh',
        width: '100%',
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url("/images/hero-bg.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#FFFFFF',
        textAlign: 'center',
        marginTop: '0'
    };

    const contentStyles = {
        maxWidth: '800px',
        padding: '0 1rem'
    };

    return (
        <div style={heroSectionStyles}>
            <div style={contentStyles} className="fade-in">
                <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>The Cosy Grid</h1>
                <p style={{ fontSize: '1.5rem', marginBottom: '2.5rem', fontStyle: 'italic', fontWeight: '300' }}>
                    Where every cup tells a story and every corner feels like home.
                </p>
                <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a href="#booking" className="btn btn-primary" style={{ backgroundColor: '#D4AF37', border: 'none' }}>Book a Table</a>
                    <a href="#menu" className="btn btn-outline" style={{ borderColor: '#FFFFFF', color: '#FFFFFF' }}>View Menu</a>
                </div>
            </div>

            <style>{`
                @media (max-width: 768px) {
                    h1 { font-size: 2.5rem !important; }
                    p { font-size: 1.1rem !important; }
                }
            `}</style>
        </div>
    );
};

export default Hero;
