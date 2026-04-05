import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logoImg from '../assets/logo.png'

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false)
    const [logoError, setLogoError] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <header className={`navbar glass ${scrolled ? 'scrolled' : ''}`} id="navbar">
            <div className="container navbar-content">
                <div className="logo">
                    <Link to="/" className="logo-link">
                        {!logoError ? (
                            <img 
                                src={logoImg} 
                                alt="Zeta Engineering" 
                                className="navbar-logo"
                                onError={() => setLogoError(true)}
                            />
                        ) : (
                            <>ZETA<span> ENGINEERING</span></>
                        )}
                    </Link>
                </div>
                <nav className="nav-links">
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/services">Services</Link></li>
                        <li><Link to="/projects">Projects</Link></li>
                        <li><Link to="/gallery">Gallery</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                        <li><Link to="/contact" className="btn btn-primary nav-btn">Estimate</Link></li>
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Navbar
