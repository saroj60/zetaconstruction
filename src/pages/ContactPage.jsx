import React, { useState } from 'react'

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        projectType: 'General Inquiry',
        message: ''
    })
    const [status, setStatus] = useState('')

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setStatus('SENDING...')
        // Simulate API call
        setTimeout(() => {
            setStatus('MESSAGE SENT!')
            setFormData({ name: '', phone: '', email: '', projectType: 'General Inquiry', message: '' })
            setTimeout(() => setStatus(''), 3000)
        }, 1500)
    }

    return (
        <div className="contact-page">
            <section className="hero small-hero" style={{ height: '40vh', backgroundImage: "url('https://images.unsplash.com/photo-1516216628859-9bccecad13ef?auto=format&fit=crop&q=80&w=2000')" }}>
                <div className="hero-overlay"></div>
                <div className="container hero-content text-center">
                    <h1 className="reveal">Contact Us</h1>
                    <p className="reveal delay-1">Let's build your next landmark together.</p>
                </div>
            </section>

            <section className="section-padding">
                <div className="container contact-grid">
                    <div className="contact-form-container reveal">
                        <div className="section-header">
                            <h4 style={{ color: 'var(--primary)', letterSpacing: '0.2rem' }}>SEND A MESSAGE</h4>
                            <h2>INQUIRE ABOUT A PROJECT</h2>
                            <div className="divider"></div>
                        </div>
                        
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <input 
                                    type="text" 
                                    name="name" 
                                    placeholder="Full Name" 
                                    value={formData.name}
                                    onChange={handleChange}
                                    required 
                                />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <input 
                                        type="tel" 
                                        name="phone" 
                                        placeholder="Phone Number" 
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required 
                                    />
                                </div>
                                <div className="form-group">
                                    <input 
                                        type="email" 
                                        name="email" 
                                        placeholder="Email Address" 
                                        value={formData.email}
                                        onChange={handleChange}
                                        required 
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <select 
                                    name="projectType" 
                                    value={formData.projectType}
                                    onChange={handleChange}
                                    style={{ width: '100%', padding: '1rem', background: '#2a2a2a', border: 'none', color: '#fff', borderRadius: '5px' }}
                                >
                                    <option>General Inquiry</option>
                                    <option>Industrial Construction</option>
                                    <option>Residential Project</option>
                                    <option>Infrastructure/Civil Works</option>
                                    <option>Structural Consultancy</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <textarea 
                                    name="message" 
                                    rows="5" 
                                    placeholder="Tell us about your project" 
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                                {status || 'SUBMIT INQUIRY'}
                            </button>
                        </form>
                    </div>

                    <div className="contact-info-container reveal">
                        <div className="info-card glass">
                            <h3>HEADQUARTERS</h3>
                            <div className="info-item">
                                <i className="fa-solid fa-location-dot"></i>
                                <p>Zeta Engineering And Civil Construction services Pvt. Ltd<br/>Pokhara 33700, Nepal</p>
                            </div>
                            <div className="info-item">
                                <i className="fa-solid fa-phone"></i>
                                <p>+977 984-6740399</p>
                            </div>
                            <div className="info-item">
                                <i className="fa-solid fa-envelope"></i>
                                <p>contact@zeta-construction.com</p>
                            </div>
                            
                            <div className="whatsapp-box" style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(37, 211, 102, 0.1)', borderRadius: '10px', border: '1px solid #25D366' }}>
                                <h4 style={{ color: '#25D366', marginBottom: '1rem' }}>QUICK CONTACT</h4>
                                <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>Need an instant response? Chat with our experts on WhatsApp.</p>
                                <a 
                                    href="https://wa.me/9779846740399" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="btn btn-whatsapp"
                                    style={{ background: '#25D366', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
                                >
                                    <i className="fa-brands fa-whatsapp" style={{ fontSize: '1.2rem' }}></i>
                                    WHATSAPP US
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="map-section reveal">
                <iframe 
                    title="Google Maps Location"
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14062.827727192773!2d83.9754533!3d28.2137607!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399595d9bdf5781f%3A0x29d29c077223c2b8!2sZeta%20Engineering%20And%20Civil%20Construction%20services%20Pvt.%20Ltd!5e0!3m2!1sen!2snp!4v1711900000000!5m2!1sen!2snp" 
                    width="100%" 
                    height="450" 
                    style={{ border: 0 }} 
                    allowFullScreen="" 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </section>
        </div>
    )
}

export default ContactPage
