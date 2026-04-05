import React from 'react'
import { Link } from 'react-router-dom'
import { useData } from '../context/DataContext'
import logoImg from '../assets/logo.png'

const Footer = () => {
    const { services } = useData()
    // Get the first 4 services for the quick links
    const topServices = services.slice(0, 4)

    return (
        <footer className="footer-mega">
            <div className="container">
                <div className="footer-grid">
                    {/* Column 1: Brand & Mission */}
                    <div className="footer-col brand-col">
                        <img 
                            src={logoImg} 
                            alt="Zeta Engineering Logo" 
                            style={{ height: '110px', width: 'auto', marginBottom: '1.5rem', borderRadius: '4px' }} 
                        />
                        <h2 className="footer-logo" style={{ marginTop: '0' }}>ZETA <span>ENGINEERING</span></h2>
                        <p className="footer-mission">
                            Shaping the future through engineering precision. We construct legacies of resilience, innovation, and sustainability across Nepal and beyond.
                        </p>
                        <div className="footer-socials">
                            <a href="#" aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></a>
                            <a href="#" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
                            <a href="#" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
                            <a href="#" aria-label="Twitter"><i className="fa-brands fa-x-twitter"></i></a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="footer-col links-col">
                        <h3>QUICK LINKS</h3>
                        <ul>
                            <li><Link to="/"><i className="fa-solid fa-chevron-right"></i> Home</Link></li>
                            <li><Link to="/about"><i className="fa-solid fa-chevron-right"></i> About Us</Link></li>
                            <li><Link to="/projects"><i className="fa-solid fa-chevron-right"></i> Our Projects</Link></li>
                            <li><Link to="/gallery"><i className="fa-solid fa-chevron-right"></i> Gallery</Link></li>
                            <li><Link to="/contact"><i className="fa-solid fa-chevron-right"></i> Contact</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Key Services */}
                    <div className="footer-col links-col">
                        <h3>KEY SERVICES</h3>
                        <ul>
                            {topServices.map((service) => (
                                <li key={service.id}>
                                    <Link to="/services"><i className="fa-solid fa-chevron-right"></i> {service.title}</Link>
                                </li>
                            ))}
                            <li><Link to="/services"><i className="fa-solid fa-arrow-right"></i> View All Services</Link></li>
                        </ul>
                    </div>

                    {/* Column 4: Contact Info */}
                    <div className="footer-col contact-col">
                        <h3>HEADQUARTERS</h3>
                        <div className="footer-contact-item">
                            <i className="fa-solid fa-location-dot"></i>
                            <p>Zeta Engineering And Civil Construction services Pvt. Ltd<br/>Pokhara 33700, Nepal</p>
                        </div>
                        <div className="footer-contact-item">
                            <i className="fa-solid fa-phone"></i>
                            <p>+977 984-6740399</p>
                        </div>
                        <div className="footer-contact-item">
                            <i className="fa-solid fa-envelope"></i>
                            <p>contact@zeta-construction.com</p>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom Bar */}
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Zeta Engineering & Civil Construction. All Rights Reserved.</p>
                    <p className="footer-credit">Aesthetics by Antigravity AI | React Version</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
