import React from 'react'
import { useData } from '../context/DataContext'

const Clients = () => {
    const { clients } = useData()

    return (
        <section className="section-padding clients-section" id="clients">
            <div className="container">
                <div className="section-header text-center reveal">
                    <h4 style={{ color: 'var(--primary)', letterSpacing: '0.2rem' }}>TRUSTED BY</h4>
                    <h2>OUR VALUED PARTNERS</h2>
                    <p style={{ marginTop: '1rem', opacity: 0.8, maxWidth: '600px', marginInline: 'auto' }}>
                        We have worked with leading organizations and delivered quality construction services across diverse engineering sectors.
                    </p>
                    <div className="divider center"></div>
                </div>

                <div className="clients-grid">
                    {clients.map((client, index) => (
                        <div 
                            key={client.id} 
                            className={`client-item reveal delay-${index % 4}`}
                        >
                            <img src={client.logo} alt={client.name} className="client-logo" title={client.name} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Clients
