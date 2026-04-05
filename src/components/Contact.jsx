import React, { useState } from 'react'

const Contact = () => {
    const [status, setStatus] = useState('Submit Inquiry');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus('SENDING...');
        
        setTimeout(() => {
            setStatus('MESSAGE SENT!');
            setIsSubmitting(false);
            e.target.reset();
            
            setTimeout(() => {
                setStatus('Submit Inquiry');
            }, 3000);
        }, 1500);
    };

    return (
        <section className="section-padding contact-section" id="contact">
            <div className="container contact-grid">
                <div className="contact-form reveal">
                    <h2>GET A FREE QUOTE</h2>
                    <form onSubmit={handleSubmit}>
                        <input type="text" placeholder="Full Name" required />
                        <input type="email" placeholder="Email Address" required />
                        <select defaultValue="Choose Service Type">
                            <option disabled>Choose Service Type</option>
                            <option>Industrial Civil Works</option>
                            <option>Commercial Buildings</option>
                            <option>Consulting</option>
                        </select>
                        <textarea rows="5" placeholder="Your Message"></textarea>
                        <button 
                            type="submit" 
                            className="btn btn-primary" 
                            disabled={isSubmitting}
                            style={{ backgroundColor: status === 'MESSAGE SENT!' ? '#27ae60' : '' }}
                        >
                            {status}
                        </button>
                    </form>
                </div>
                <div className="contact-info reveal delay-1">
                    <h2>HEADQUARTERS</h2>
                    <div className="info-item-small" style={{ marginBottom: '1.5rem' }}>
                        <p style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                            <i className="fa-solid fa-location-dot" style={{ marginTop: '5px' }}></i>
                            <span>Zeta Engineering And Civil Construction services Pvt. Ltd<br/>Pokhara 33700, Nepal</span>
                        </p>
                    </div>
                    <p><i className="fa-solid fa-phone"></i> +977 984-6740399</p>
                    <p><i className="fa-solid fa-envelope"></i> contact@zeta-construction.com</p>
                    
                    <div className="whatsapp-small-box" style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(37, 211, 102, 0.05)', borderRadius: '10px', borderLeft: '3px solid #25D366' }}>
                        <p style={{ fontSize: '0.85rem', marginBottom: '1rem', color: '#888' }}>Instant expert advice via WhatsApp.</p>
                        <a 
                            href="https://wa.me/9779846740399" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="btn btn-whatsapp"
                            style={{ background: '#25D366', color: '#fff', padding: '0.7rem 1.2rem', fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                        >
                            <i className="fa-brands fa-whatsapp"></i>
                            CHAT NOW
                        </a>
                    </div>

                    <div className="social-links" style={{ marginTop: '2rem' }}>
                        <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                        <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                        <a href="#"><i className="fa-brands fa-instagram"></i></a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
