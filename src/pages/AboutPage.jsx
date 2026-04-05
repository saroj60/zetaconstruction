import React from 'react'

const AboutPage = () => {
    return (
        <div className="about-page">
            <section className="hero small-hero" style={{ height: '40vh', backgroundImage: "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=2000')" }}>
                <div className="hero-overlay"></div>
                <div className="container hero-content text-center">
                    <h1 className="reveal">About Us</h1>
                    <p className="reveal delay-1">Precision, Integrity, and Legacy in Engineering.</p>
                </div>
            </section>
            
            <section className="section-padding" id="about-content">
                <div className="container about-grid">
                    <div className="about-text reveal">
                        <h4 style={{ color: 'var(--primary)', letterSpacing: '0.2rem', fontWeight: 400 }}>Legacy of Trust</h4>
                        <h2>OVER A DECADE OF ARCHITECTURAL EXCELLENCE</h2>
                        <div className="divider"></div>
                        <p>Zeta Engineering & Civil Construction was founded on the principles of integrity, innovation, and safety. We don't just build structures; we build enduring legacies that redefine cityscapes and empower industries.</p>
                        <ul className="about-list" style={{ marginTop: '2rem' }}>
                            <li style={{ marginBottom: '1rem' }}><i className="fa-solid fa-circle-check" style={{ color: 'var(--primary)', marginRight: '10px' }}></i> <span>Zero compromise on safety and environmental standards.</span></li>
                            <li style={{ marginBottom: '1rem' }}><i className="fa-solid fa-circle-check" style={{ color: 'var(--primary)', marginRight: '10px' }}></i> <span>Integrating advanced BIM and AR technologies in execution.</span></li>
                            <li><i className="fa-solid fa-circle-check" style={{ color: 'var(--primary)', marginRight: '10px' }}></i> <span>Global supply chain for high-performance materials.</span></li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default AboutPage
