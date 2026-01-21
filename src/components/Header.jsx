import React, { useState, useEffect } from 'react';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Menu', href: '#menu' },
        { name: 'Services', href: '#services' },
        { name: 'Booking', href: '#booking' },
        { name: 'Reviews', href: '#reviews' },
        { name: 'Contact', href: '#contact' }
    ];

    const headerStyles = {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 1000,
        padding: isScrolled ? '1rem 0' : '1.5rem 0',
        backgroundColor: isScrolled ? 'rgba(62, 39, 35, 0.95)' : 'transparent',
        boxShadow: isScrolled ? '0 2px 10px rgba(0,0,0,0.1)' : 'none',
        transition: 'all 0.4s ease',
        color: isScrolled ? '#FFFFFF' : '#3E2723'
    };

    const logoStyles = {
        fontSize: '1.8rem',
        fontWeight: 'bold',
        fontFamily: 'Playfair Display, serif'
    };

    const mobileMenuStyles = {
        display: isMobileMenuOpen ? 'flex' : 'none',
        flexDirection: 'column',
        position: 'absolute',
        top: '100%',
        left: 0,
        width: '100%',
        backgroundColor: '#3E2723',
        padding: '2rem',
        gap: '1.5rem',
        textAlign: 'center'
    };

    return (
        <header style={headerStyles}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={logoStyles}>
                    The Cosy <span style={{ color: '#D4AF37' }}>Grid</span>
                </div>

                {/* Desktop Nav */}
                <nav className="desktop-nav" style={{ display: 'flex', gap: '2rem' }}>
                    {navLinks.map(link => (
                        <a
                            key={link.name}
                            href={link.href}
                            style={{ fontWeight: '600', color: 'inherit' }}
                            onMouseOver={(e) => e.target.style.color = '#D4AF37'}
                            onMouseOut={(e) => e.target.style.color = 'inherit'}
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                {/* Mobile Toggle */}
                <div
                    className="mobile-toggle"
                    style={{ fontSize: '1.5rem', cursor: 'pointer', display: 'none' }}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    <i className={isMobileMenuOpen ? "fas fa-times" : "fas fa-bars"}></i>
                </div>

                {/* Mobile Nav */}
                <nav style={mobileMenuStyles}>
                    {navLinks.map(link => (
                        <a
                            key={link.name}
                            href={link.href}
                            style={{ color: '#FFFFFF', fontSize: '1.2rem' }}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>
            </div>

            <style>{`
                @media (max-width: 992px) {
                    .desktop-nav { display: none !important; }
                    .mobile-toggle { display: block !important; }
                }
            `}</style>
        </header>
    );
};

export default Header;
