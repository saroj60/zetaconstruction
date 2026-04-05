import React from 'react'
import Projects from '../components/Projects'

const ProjectsPage = () => {
    return (
        <div className="projects-page">
            <section className="hero small-hero" style={{ height: '40vh', backgroundImage: "url('https://images.unsplash.com/photo-1590644365607-1c5a71d69077?auto=format&fit=crop&q=80&w=2000')" }}>
                <div className="hero-overlay"></div>
                <div className="container hero-content text-center">
                    <h1 className="reveal">Portfolio</h1>
                    <p className="reveal delay-1">Explore our monumental achievements in construction.</p>
                </div>
            </section>
            
            <Projects />
        </div>
    )
}

export default ProjectsPage
