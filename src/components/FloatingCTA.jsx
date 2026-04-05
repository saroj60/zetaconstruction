import React from 'react'
import { Link } from 'react-router-dom'

const FloatingCTA = () => {
    return (
        <Link to="/contact" className="floating-cta reveal active" title="Get a Quote">
            <span className="cta-icon">
                <i className="fa-solid fa-file-invoice-dollar"></i>
            </span>
            <span className="cta-text">GET A QUOTE</span>
        </Link>
    )
}

export default FloatingCTA
