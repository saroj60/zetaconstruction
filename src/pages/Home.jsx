import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Projects from '../components/Projects'
import Contact from '../components/Contact'
import Testimonials from '../components/Testimonials'
import Clients from '../components/Clients'
import StatCounter from '../components/StatCounter'
import { siteData } from '../data/siteData'
import blueprintImg from '../assets/nepal-blueprint.png'

const Home = () => {
    const [showScroll, setShowScroll] = useState(false)
    const { stats } = siteData

    useEffect(() => {
        const checkScroll = () => {
            setShowScroll(window.scrollY > 400)
        }
        window.addEventListener('scroll', checkScroll)
        return () => window.removeEventListener('scroll', checkScroll)
    }, [])

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <div className="home-page">
            <Hero />
            
            {/* Stats Summary with Sketch & Details */}
            <section className="stats-section section-padding" id="stats">
                <div className="container">
                    <div className="stats-split-layout">
                        <div className="stats-content reveal">
                            <h4 style={{ color: 'var(--primary)', letterSpacing: '0.2rem' }}>OUR IMPACT IN NEPAL</h4>
                            <h2>BUILDING THE NATION</h2>
                            <div className="divider"></div>
                            <p>Zeta Engineering is deeply committed to shaping the infrastructure of Nepal. From the bustling streets of Pokhara to remote structural developments, our blueprint strategy focuses on seismic resilience, sustainability, and architectural excellence in every project we undertake.</p>
                            <div className="sketch-wrapper mt-4">
                                <img src={blueprintImg} alt="Nepal Architecture Sketch" className="sketch-image" />
                                <div className="sketch-overlay text-center">
                                    <h5 style={{color: '#fff', letterSpacing: '2px', textShadow: '0 2px 4px rgba(0,0,0,0.5)'}}>POKHARA, NEPAL</h5>
                                </div>
                            </div>
                        </div>
                        <div className="stats-counters-wrapper reveal delay-1">
                            <div className="stats-grid-2x2">
                                {stats.map((stat, index) => (
                                    <StatCounter key={index} value={stat.value} label={stat.label} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* About Summary */}
            <section className="section-padding about-summary" style={{ background: 'var(--bg-light)' }}>
                <div className="container about-grid">
                    <div className="about-text reveal">
                        <h4 style={{ color: 'var(--primary)', letterSpacing: '0.2rem' }}>OUR MISSION</h4>
                        <h2>BUILDING LEGACIES THROUGH ENGINEERING PRECISION</h2>
                        <div className="divider"></div>
                        <p>At Zeta Engineering & Civil Construction, we combine high-performance materials with advanced structural expertise to deliver projects that stand the test of time. From industrial hubs to urban landmark developments, our commitment to safety and innovation is unwavering.</p>
                        <Link to="/about" className="btn btn-outline" style={{ marginTop: '2rem' }}>LEARN MORE ABOUT US</Link>
                    </div>
                </div>
            </section>

            {/* Services Summary */}
            <Services limit={3} />
            <div className="container text-center" style={{ marginTop: '-40px', marginBottom: '80px' }}>
                <Link to="/services" className="btn btn-outline reveal">VIEW ALL SPECIALTIES</Link>
            </div>

            {/* Projects Summary */}
            <Projects limit={2} />
            <div className="container text-center" style={{ marginTop: '-40px', marginBottom: '80px' }}>
                <Link to="/projects" className="btn btn-outline reveal">EXPLORE FULL PORTFOLIO</Link>
            </div>

            {/* Clients / Trusted By */}
            <Clients />

            {/* Testimonials */}
            <Testimonials />

            {/* Contact Integration */}
            <Contact />

            {/* Back to Top */}
            <button 
                className={`back-to-top glass ${showScroll ? 'visible' : ''}`} 
                onClick={scrollToTop}
                title="Scroll to Top"
            >
                <i className="fa-solid fa-arrow-up"></i>
            </button>
        </div>
    )
}

export default Home
