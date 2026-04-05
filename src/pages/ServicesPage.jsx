import React from 'react'
import Services from '../components/Services'

const ServicesPage = () => {
    return (
        <div className="services-page">
            <section className="hero small-hero" style={{ height: '40vh', backgroundImage: "url('https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=2000')" }}>
                <div className="hero-overlay"></div>
                <div className="container hero-content text-center">
                    <h1 className="reveal">Professional Specialties</h1>
                    <p className="reveal delay-1">End-to-end engineering excellence from structural skeletons to turnkey interiors.</p>
                </div>
            </section>

            {/* ZETA Real Estate Highlight */}
            <section className="real-estate-highlight section-padding" style={{ background: 'var(--bg-light)' }}>
                <div className="container about-grid">
                     <div className="about-text reveal">
                         <h4 style={{ color: 'var(--primary)', letterSpacing: '0.2rem' }}>ZETA REAL ESTATE DIVISION</h4>
                         <h2>BEYOND CONSTRUCTION: END-TO-END DEVELOPMENT</h2>
                         <div className="divider"></div>
                         <p>We are not just builders; we are visionary developers. Zeta's Real Estate Division specializes in land acquisition, master urban planning, and the execution of premium residential and commercial estates.</p>
                         <p style={{ marginTop: '1rem' }}>Whether you are an investor looking for lucrative commercial hubs or a family seeking a luxury bespoke villa, our integrated approach ensures superior quality, legal compliance, and exceptional ROI from blueprint to handover.</p>
                         
                         <ul className="about-list" style={{ marginTop: '2rem', listStyle: 'none', padding: 0 }}>
                            <li style={{ marginBottom: '1rem', fontWeight: 600 }}><i className="fa-solid fa-house-chimney" style={{ color: 'var(--primary)', marginRight: '10px' }}></i> <span>Premium Residential Housing & Villas</span></li>
                            <li style={{ marginBottom: '1rem', fontWeight: 600 }}><i className="fa-solid fa-city" style={{ color: 'var(--primary)', marginRight: '10px' }}></i> <span>Commercial Plazas & Corporate Hubs</span></li>
                            <li style={{ fontWeight: 600 }}><i className="fa-solid fa-map-location-dot" style={{ color: 'var(--primary)', marginRight: '10px' }}></i> <span>Strategic Land Plotting & Urban Planning</span></li>
                        </ul>
                     </div>
                     <div className="about-image-wrapper reveal delay-1" style={{ position: 'relative' }}>
                        <img 
                            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800" 
                            alt="Zeta Real Estate Development" 
                            style={{ width: '100%', borderRadius: '15px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} 
                        />
                         <div className="glass" style={{
                             position: 'absolute', 
                             bottom: '-20px', 
                             left: '-20px', 
                             background: 'var(--primary)', 
                             padding: '2rem', 
                             borderRadius: '10px', 
                             color: 'var(--secondary)', 
                             fontWeight: 800, 
                             fontSize: '1.2rem', 
                             boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
                         }}>
                             PREMIUM<br/>PROPERTIES
                         </div>
                     </div>
                </div>
            </section>
            
            <Services />
        </div>
    )
}

export default ServicesPage
