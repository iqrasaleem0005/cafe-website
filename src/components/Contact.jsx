import React from 'react';

const Contact = () => {
    return (
        <div className="container">
            <h2 className="section-title">Visit Us</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '3rem' }} className="contact-grid">

                {/* Map Section */}
                <div style={{ borderRadius: '20px', overflow: 'hidden', height: '450px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.551556094243!2d74.3436113!3d31.4811111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDI4JzUyLjAiTiA3NMKwMjAnMzcuMCJF!5e0!3m2!1sen!2s!4v1705300000000!5m2!1sen!2s"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        title="Cafe Map"
                    ></iframe>
                </div>

                {/* Contact Info */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div>
                        <h3 style={{ color: '#3E2723', marginBottom: '1rem', borderBottom: '2px solid #D4AF37', pb: '0.5rem', display: 'inline-block' }}>Contact Information</h3>
                        <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            <p><i className="fas fa-map-marker-alt" style={{ color: '#D4AF37', marginRight: '1rem', width: '20px' }}></i> 123 Artisan Street, Gourmet District, City 45678</p>
                            <p><i className="fas fa-phone-alt" style={{ color: '#D4AF37', marginRight: '1rem', width: '20px' }}></i> +1 (234) 567-8901</p>
                            <p><i className="fas fa-envelope" style={{ color: '#D4AF37', marginRight: '1rem', width: '20px' }}></i> hello@thecosygrid.com</p>
                        </div>
                    </div>

                    <div>
                        <h3 style={{ color: '#3E2723', marginBottom: '1rem', borderBottom: '2px solid #D4AF37', pb: '0.5rem', display: 'inline-block' }}>Opening Hours</h3>
                        <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Monday - Friday</span> <span>07:00 AM - 09:00 PM</span></div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Saturday</span> <span>08:00 AM - 10:00 PM</span></div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Sunday</span> <span>09:00 AM - 08:00 PM</span></div>
                        </div>
                    </div>

                    <div>
                        <h3 style={{ color: '#3E2723', marginBottom: '1rem', borderBottom: '2px solid #D4AF37', pb: '0.5rem', display: 'inline-block' }}>Follow Our Journey</h3>
                        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem', fontSize: '1.5rem' }}>
                            <a href="#" style={{ color: '#3b5998' }}><i className="fab fa-facebook"></i></a>
                            <a href="#" style={{ color: '#E1306C' }}><i className="fab fa-instagram"></i></a>
                            <a href="#" style={{ color: '#1DA1F2' }}><i className="fab fa-twitter"></i></a>
                            <a href="#" style={{ color: '#FF0000' }}><i className="fab fa-youtube"></i></a>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @media (max-width: 992px) {
                    .contact-grid { grid-template-columns: 1fr !important; }
                    iframe { height: 300px !important; }
                }
            `}</style>
        </div>
    );
};

export default Contact;
