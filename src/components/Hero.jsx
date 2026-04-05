import React from 'react'
import heroVideo from '../assets/herovideo.mp4'

const Hero = () => {
    return (
        <section className="hero" id="hero">
            <video autoPlay loop muted playsInline className="hero-video">
                <source src={heroVideo} type="video/mp4" />
            </video>
            <div className="hero-overlay"></div>
            <div className="container hero-content text-center">
                <h2 className="reveal" style={{ color: 'var(--primary)', letterSpacing: '0.2rem', fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.5rem' }}>ZETA ENGINEERING & CIVIL CONSTRUCTION</h2>
                <h4 className="reveal delay-1" style={{ letterSpacing: '0.1rem', marginBottom: '1.5rem', opacity: 0.9 }}>Precision Engineering & Development</h4>
                <h1 className="reveal delay-2">WE BUILD THE <span>FOUNDATIONS</span> OF MODERN CIVILIZATION.</h1>
                <p className="reveal delay-3">Delivering excellence in heavy infrastructure, industrial facilities, and urban developments across the globe with unmatched precision.</p>
                <div className="hero-btns reveal delay-3">
                    <a href="#projects" className="btn btn-primary">Our Portfolio</a>
                    <a href="#contact" className="btn btn-outline">Consult Experts</a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
