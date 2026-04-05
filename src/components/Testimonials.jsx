import React, { useState, useEffect } from 'react'
import { siteData } from '../data/siteData'

const Testimonials = () => {
    const { testimonials } = siteData

    return (
        <section className="section-padding testimonials-section" id="testimonials">
            <div className="container">
                <div className="section-header text-center reveal">
                    <h4 style={{ color: 'var(--primary)', letterSpacing: '0.2rem' }}>TRUSTED BY CLIENTS</h4>
                    <h2>WHAT OUR PARTNERS SAY</h2>
                    <div className="divider center"></div>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map((item, index) => (
                        <div 
                            key={item.id} 
                            className={`testimonial-card reveal delay-${index + 1}`}
                        >
                            <div className="card-top">
                                <i className="fa-solid fa-quote-left quote-icon"></i>
                            </div>
                            <p className="quote">{item.quote}</p>
                            <div className="client-meta">
                                <img src={item.avatar} alt={item.name} className="client-avatar" />
                                <div className="client-details">
                                    <h5>{item.name}</h5>
                                    <p>{item.designation}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Testimonials
