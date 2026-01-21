import React from 'react';

const Services = () => {
    const services = [
        {
            title: 'Dine-In Experience',
            desc: 'Enjoy our cosy atmosphere with premium seating and ambient music.',
            icon: 'fa-utensils'
        },
        {
            title: 'Express Takeaway',
            desc: 'In a rush? Order ahead and pick up your favourite brew in minutes.',
            icon: 'fa-walking'
        },
        {
            title: 'Table Reservation',
            desc: 'Plan ahead for meetings, dates, or celebrations. We hold your spot.',
            icon: 'fa-calendar-check'
        }
    ];

    return (
        <div className="container">
            <h2 className="section-title">Our Services</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                {services.map((service, idx) => (
                    <div
                        key={idx}
                        style={{
                            padding: '3rem 2rem',
                            textAlign: 'center',
                            backgroundColor: '#FFFFFF',
                            borderRadius: '15px',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                            transition: 'all 0.3s ease',
                            border: '1px solid #F5F5F5'
                        }}
                        className="service-card"
                    >
                        <i className={`fas ${service.icon}`} style={{ fontSize: '2.5rem', color: '#D4AF37', marginBottom: '1.5rem' }}></i>
                        <h3 style={{ marginBottom: '1rem', color: '#3E2723' }}>{service.title}</h3>
                        <p style={{ color: '#666' }}>{service.desc}</p>
                    </div>
                ))}
            </div>

            <style>{`
                .service-card:hover {
                    transform: translateY(-10px);
                    box-shadow: 0 15px 40px rgba(62, 39, 35, 0.1);
                    border-color: #D4AF37;
                }
            `}</style>
        </div>
    );
};

export default Services;
