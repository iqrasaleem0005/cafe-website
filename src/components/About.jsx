import React from 'react';

const About = () => {
    const sectionStyles = {
        background: 'linear-gradient(135deg, #FFF8E1 0%, #FFFFFF 100%)',
        padding: '6rem 0',
        position: 'relative',
        overflow: 'hidden'
    };

    const containerStyles = {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 2rem'
    };

    const gridStyles = {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '5rem',
        alignItems: 'center',
        marginTop: '3rem'
    };

    const imageContainerStyles = {
        position: 'relative',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
        transform: 'perspective(1000px) rotateY(-5deg)',
        transition: 'transform 0.5s ease'
    };

    const imageStyles = {
        width: '100%',
        height: 'auto',
        display: 'block',
        transition: 'transform 0.5s ease'
    };

    const textContainerStyles = {
        paddingRight: '2rem'
    };

    const subtitleStyles = {
        fontSize: '0.95rem',
        letterSpacing: '3px',
        textTransform: 'uppercase',
        color: '#D4AF37',
        fontWeight: '600',
        marginBottom: '1rem'
    };

    const headingStyles = {
        fontSize: '2.8rem',
        marginBottom: '1.5rem',
        color: '#2C1810',
        fontWeight: '700',
        lineHeight: '1.2',
        fontFamily: '"Playfair Display", serif'
    };

    const paragraphStyles = {
        marginBottom: '1.5rem',
        fontSize: '1.1rem',
        lineHeight: '1.8',
        color: '#5D4037',
        opacity: '0.9'
    };

    const statsContainerStyles = {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '1.5rem',
        marginTop: '3rem'
    };

    const statCardStyles = {
        background: 'white',
        padding: '2rem 1.5rem',
        borderRadius: '15px',
        textAlign: 'center',
        boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        border: '1px solid rgba(212, 175, 55, 0.1)'
    };

    const statNumberStyles = {
        color: '#D4AF37',
        fontSize: '2.5rem',
        fontWeight: '700',
        marginBottom: '0.5rem',
        fontFamily: '"Playfair Display", serif'
    };

    const statLabelStyles = {
        color: '#5D4037',
        fontSize: '0.95rem',
        fontWeight: '500',
        letterSpacing: '0.5px'
    };



    const values = [
        {
            icon: 'fa-leaf',
            title: 'Sustainability',
            desc: 'Ethically sourced, environmentally conscious'
        },
        {
            icon: 'fa-heart',
            title: 'Passion',
            desc: 'Every cup crafted with love and expertise'
        },
        {
            icon: 'fa-star',
            title: 'Quality',
            desc: 'Premium ingredients, exceptional results'
        }
    ];

    return (
        <div style={sectionStyles} id="about-section">
            <div style={containerStyles}>
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                    <p style={subtitleStyles}>Discover Our Journey</p>
                    <h2 style={{ ...headingStyles, fontSize: '3.5rem' }}>Our Story</h2>
                    <p style={{ ...paragraphStyles, maxWidth: '700px', margin: '0 auto', fontSize: '1.2rem' }}>
                        A tale of passion, craftsmanship, and community
                    </p>
                </div>

                {/* Main Content Grid */}
                <div style={gridStyles} className="about-grid">
                    <div style={textContainerStyles} className="about-text">
                        <h3 style={headingStyles}>Where Passion Meets Perfection</h3>
                        <p style={paragraphStyles}>
                            Founded in 2024, <strong>The Cosy Grid</strong> emerged from a passionate vision: to craft a sanctuary where contemporary elegance harmonizes with the authentic warmth of a cherished neighborhood café.
                        </p>
                        <p style={paragraphStyles}>
                            We understand that life's structured grid—your schedules, connections, and daily rhythms—deserves moments of genuine comfort. Here, every ethically-sourced bean tells a story, every artisan pastry is crafted with care, and every corner invites you to pause and savor.
                        </p>
                        <p style={{ ...paragraphStyles, fontStyle: 'italic', color: '#D4AF37', fontSize: '1.15rem', fontWeight: '500' }}>
                            "More than coffee. It's an experience, a community, a home away from home."
                        </p>

                        <div style={statsContainerStyles} className="stats-grid">
                            <div style={statCardStyles} className="stat-card">
                                <div style={statNumberStyles}>10+</div>
                                <div style={statLabelStyles}>Specialty Blends</div>
                            </div>
                            <div style={statCardStyles} className="stat-card">
                                <div style={statNumberStyles}>15+</div>
                                <div style={statLabelStyles}>Artisan Pastries</div>
                            </div>
                            <div style={statCardStyles} className="stat-card">
                                <div style={statNumberStyles}>5★</div>
                                <div style={statLabelStyles}>Excellence</div>
                            </div>
                        </div>
                    </div>

                    <div style={imageContainerStyles} className="about-image">
                        <img
                            src="/images/about-cafe.png"
                            alt="The Cosy Grid Cafe Interior"
                            style={imageStyles}
                        />
                    </div>
                </div>



                {/* Core Values */}
                <div style={{ marginTop: '6rem' }}>
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <p style={subtitleStyles}>What Drives Us</p>
                        <h3 style={{ ...headingStyles, fontSize: '2.5rem' }}>Our Core Values</h3>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '2rem'
                    }} className="values-grid">
                        {values.map((value, idx) => (
                            <div
                                key={idx}
                                style={{
                                    background: 'linear-gradient(135deg, #FFFFFF 0%, #FFF8E1 100%)',
                                    padding: '3rem 2rem',
                                    borderRadius: '15px',
                                    textAlign: 'center',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                                    transition: 'all 0.3s ease',
                                    border: '1px solid rgba(212, 175, 55, 0.1)'
                                }}
                                className="value-card"
                            >
                                <i className={`fas ${value.icon}`} style={{
                                    fontSize: '3rem',
                                    color: '#D4AF37',
                                    marginBottom: '1.5rem',
                                    display: 'block'
                                }}></i>
                                <h4 style={{
                                    fontSize: '1.5rem',
                                    color: '#2C1810',
                                    marginBottom: '1rem',
                                    fontWeight: '700'
                                }}>{value.title}</h4>
                                <p style={{
                                    color: '#5D4037',
                                    fontSize: '1rem',
                                    lineHeight: '1.6',
                                    opacity: '0.85'
                                }}>{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&display=swap');
                
                .about-image:hover {
                    transform: perspective(1000px) rotateY(0deg) !important;
                }
                
                .about-image:hover img {
                    transform: scale(1.05);
                }
                
                .stat-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 15px 40px rgba(212, 175, 55, 0.2) !important;
                }


                .value-card:hover {
                    transform: scale(1.05);
                    box-shadow: 0 15px 40px rgba(212, 175, 55, 0.25) !important;
                }

                @media (max-width: 992px) {
                    .about-grid {
                        grid-template-columns: 1fr !important;
                        gap: 3rem !important;
                    }
                    .about-image {
                        order: -1;
                        transform: none !important;
                    }
                    .about-text {
                        padding-right: 0 !important;
                    }
                    .stats-grid {
                        grid-template-columns: 1fr !important;
                        gap: 1rem !important;
                    }

                    .values-grid {
                        grid-template-columns: 1fr !important;
                    }
                }

                @media (max-width: 768px) {
                    h2 {
                        font-size: 2.5rem !important;
                    }
                    h3 {
                        font-size: 2rem !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default About;
