import React from 'react'
import { useData } from '../context/DataContext'

const images = import.meta.glob('../assets/WhatsApp Image *.jpeg', { eager: true, as: 'url' });
const videos = import.meta.glob('../assets/WhatsApp Video *.mp4', { eager: true, as: 'url' });
const staticGalleryImages = Object.values(images);
const staticGalleryVideos = Object.values(videos);

// Fallback if no local images found (keep a few premium unsplash ones)
if (staticGalleryImages.length === 0) {
    staticGalleryImages.push(
        "https://images.unsplash.com/photo-1541888081622-4a00bc973cf6?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800"
    );
}

const GalleryPage = () => {
    const { gallery } = useData();

    // Map dynamic gallery IDs to a standard format for display
    const dynamicImages = gallery.map(item => item.url);
    
    // Combine static and dynamic images (dynamic first for fresh content)
    const allGalleryImages = [...dynamicImages, ...staticGalleryImages];

    return (
        <div className="gallery-page">
            <section className="hero small-hero" style={{ height: '40vh', backgroundImage: "url('https://images.unsplash.com/photo-1516216628859-9bccecad13ef?auto=format&fit=crop&q=80&w=2000')" }}>
                <div className="hero-overlay"></div>
                <div className="container hero-content text-center">
                    <h1 className="reveal active">Project Gallery</h1>
                    <p className="reveal delay-1 active">Visualizing excellence in engineering and construction.</p>
                </div>
            </section>

            <section className="section-padding">
                <div className="container">
                    {staticGalleryVideos.length > 0 && (
                        <div className="video-gallery mb-5">
                            <h2 className="section-title text-center mb-4">Site Visit Highlights</h2>
                            <div className="gallery-grid">
                                {staticGalleryVideos.map((src, index) => (
                                    <div key={index} className="gallery-item video-item reveal active">
                                        <video src={src} controls muted className="w-100" style={{ borderRadius: '12px', objectFit: 'cover', height: '100%' }} />
                                    </div>
                                ))}
                            </div>
                            <hr className="my-5 opacity-10" />
                        </div>
                    )}

                    <div className="gallery-grid">
                        {allGalleryImages.map((src, index) => (
                            <div key={index} className={`gallery-item reveal active`} style={{ transitionDelay: `${(index % 5) * 0.1}s` }}>
                                <img src={src} alt={`Zeta Asset ${index + 1}`} loading="lazy" />
                                <div className="gallery-overlay">
                                    <i className="fa-solid fa-magnifying-glass-plus"></i>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default GalleryPage
