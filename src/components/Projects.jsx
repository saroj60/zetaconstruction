import React, { useState } from 'react'
import { useData } from '../context/DataContext'

const Projects = ({ limit }) => {
    const { projects, categories } = useData()
    const [activeFilter, setActiveFilter] = useState('All')

    // Filter logic
    const filteredProjects = activeFilter === 'All' 
        ? projects 
        : projects.filter(p => p.category === activeFilter)

    // Limit if needed for home page
    const displayedProjects = limit ? filteredProjects.slice(0, limit) : filteredProjects

    return (
        <section className="section-padding projects-section" id="projects">
            <div className="container">
                <div className="filter-tabs reveal">
                    {categories.map(cat => (
                        <button 
                            key={cat} 
                            className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                            onClick={() => setActiveFilter(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="project-grid">
                    {displayedProjects.map((project, index) => (
                        <div key={project.id} className={`project-card reveal delay-${index % 3}`}>
                            <div 
                                className="project-img" 
                                style={{ backgroundImage: `url(${project.image})` }}
                            ></div>
                            <div className="project-info">
                                <h4>{project.title}</h4>
                                <p>{project.category} / {project.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects
