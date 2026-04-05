import { useData } from '../context/DataContext'

const Services = ({ limit }) => {
    const { services } = useData()
    const displayedServices = limit ? services.slice(0, limit) : services

    return (
        <section className="section-padding services-section" id="services">
            <div className="container">
                <div className="section-header text-center reveal">
                    <h4>Core Specialties</h4>
                    <h2>SERVICES WE PROVIDE</h2>
                    <div className="divider center"></div>
                </div>
                <div className="services-grid">
                    {displayedServices.map((service, index) => (
                        <div key={service.id} className={`service-card reveal delay-${index}`}>
                            <div className="service-img-wrapper">
                                <img src={service.image} alt={service.title} className="service-img" />
                            </div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Services;
