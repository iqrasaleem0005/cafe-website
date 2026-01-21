import React, { useState } from 'react';

const Menu = () => {
    const [activeCategory, setActiveCategory] = useState('coffee');

    const categories = [
        { id: 'coffee', name: 'Coffee', icon: 'fa-coffee' },
        { id: 'desserts', name: 'Desserts', icon: 'fa-cookie-bite' },
        { id: 'snacks', name: 'Light Bites', icon: 'fa-hamburger' },
        { id: 'icecream', name: 'Ice Cream', icon: 'fa-ice-cream' }
    ];

    const menuData = {
        coffee: [
            { name: 'Cappuccino', price: '1500 PKR', desc: 'Rich espresso with steamed milk and foam.' },
            { name: 'Espresso', price: '1500 PKR', desc: 'Strong and bold coffee shot.' },
            { name: 'Latte', price: '1500 PKR', desc: 'Smooth espresso with creamy steamed milk.' },
            { name: 'Mocha', price: '1500 PKR', desc: 'Espresso with chocolate and steamed milk.' }
        ],
        desserts: [
            { name: 'Signature Brownie', price: '1200 PKR', desc: 'Warm, fudgy chocolate with sea salt.' },
            { name: 'Berry Cheesecake', price: '1800 PKR', desc: 'Creamy NY style with fresh seasonal berries.' },
            { name: 'Almond Croissant', price: '1000 PKR', desc: 'Buttery, flaky, and filled with frangipane.' }
        ],
        snacks: [
            { name: 'Avocado Grid Toast', price: '2300 PKR', desc: 'Sourdough, smashed avocado, and chili flakes.' },
            { name: 'Truffle Fries', price: '1900 PKR', desc: 'Crispy potatoes with parmesan and truffle oil.' },
            { name: 'Caprese Sandwich', price: '2600 PKR', desc: 'Fresh mozzarella, tomato, and pesto.' }
        ],
        icecream: [
            { name: 'Strawberry Ice Cream', price: '500 PKR', desc: 'Fresh strawberry ice cream with real fruit pieces.' },
            { name: 'Vanilla Ice Cream', price: '500 PKR', desc: 'Classic creamy vanilla ice cream.' },
            { name: 'Caramel Ice Cream', price: '500 PKR', desc: 'Rich caramel swirl ice cream.' },
            { name: 'Chocolate Ice Cream', price: '500 PKR', desc: 'Decadent chocolate ice cream.' }
        ]
    };

    return (
        <div className="container">
            <h2 className="section-title">{categories.find(cat => cat.id === activeCategory)?.name}</h2>

            {/* Category Tabs */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
                {categories.map(cat => (
                    <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`btn ${activeCategory === cat.id ? 'btn-primary' : 'btn-outline'}`}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                        <i className={`fas ${cat.icon}`}></i>
                        {cat.name}
                    </button>
                ))}
            </div>

            {/* Menu Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {menuData[activeCategory].map((item, idx) => (
                    <div
                        key={idx}
                        style={{
                            padding: '1.5rem',
                            borderBottom: '1px solid #EAEAEA',
                            display: 'flex',
                            justifyContent: 'space-between',
                            transition: 'transform 0.3s ease'
                        }}
                        className="menu-item"
                    >
                        <div style={{ flex: 1 }}>
                            <h3 style={{ fontSize: '1.2rem', color: '#3E2723' }}>{item.name}</h3>
                            <p style={{ fontSize: '0.9rem', color: '#777', marginTop: '0.3rem' }}>{item.desc}</p>
                        </div>
                        <div style={{ fontWeight: 'bold', color: '#accent-gold', fontSize: '1.1rem' }}>
                            {item.price}
                        </div>
                    </div>
                ))}
            </div>

            <style>{`
                .menu-item:hover {
                    transform: translateX(10px);
                    color: var(--primary-brown);
                }
            `}</style>
        </div>
    );
};

export default Menu;
