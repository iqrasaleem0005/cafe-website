import React from 'react';

const Reviews = () => {
    const reviews = [
        {
            name: "Sophia Miller",
            rating: 5,
            comment: "The atmosphere is incredible! Best place in the city for a quiet coffee and book reading. The signature brownie is a must-try.",
            date: "Jan 12, 2024"
        },
        {
            name: "James Wilson",
            rating: 5,
            comment: "Excellent service and the Matcha Blossom was perfectly balanced. Definitely coming back for more!",
            date: "Jan 05, 2024"
        },
        {
            name: "Elena Rodriguez",
            rating: 4,
            comment: "Beautiful interior and very friendly staff. The avocado toast was fresh and delicious.",
            date: "Dec 28, 2023"
        }
    ];

    const renderStars = (rating) => {
        return [...Array(5)].map((_, i) => (
            <i key={i} className={`${i < rating ? 'fas' : 'far'} fa-star`} style={{ color: '#D4AF37' }}></i>
        ));
    };

    return (
        <div className="container">
            <h2 className="section-title">What Our Guests Say</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {reviews.map((rev, idx) => (
                    <div
                        key={idx}
                        style={{
                            padding: '2rem',
                            backgroundColor: '#FFFFFF',
                            borderRadius: '15px',
                            border: '1px solid #F0F0F0',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem'
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{rev.name}</div>
                            <div style={{ fontSize: '0.8rem', color: '#999' }}>{rev.date}</div>
                        </div>
                        <div>{renderStars(rev.rating)}</div>
                        <p style={{ fontStyle: 'italic', color: '#555', lineHeight: '1.7' }}>"{rev.comment}"</p>
                    </div>
                ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                <p style={{ marginBottom: '1.5rem' }}>Want to share your experience?</p>
                <button className="btn btn-outline">Leave a Review</button>
            </div>
        </div>
    );
};

export default Reviews;
