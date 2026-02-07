import React, { useMemo } from 'react';
import InfiniteGallery from '../components/ui/3d-gallery-photography';
import { useProjects } from '../context/ProjectContext';
import { useContactSettings } from '../context/ContactContext';
import './Home.css';

const Home: React.FC = () => {
    const { projects } = useProjects();
    const { settings } = useContactSettings();

    const galleryImages = useMemo(() => {
        // Collect unique project images
        const uniqueUrls = new Set<string>();
        if (projects.length > 0) {
            projects.forEach(p => {
                if (p.coverImage && p.coverImage.startsWith('http')) uniqueUrls.add(p.coverImage);
                if (p.images && Array.isArray(p.images)) {
                    p.images.forEach(img => {
                        if (img && img.startsWith('http')) uniqueUrls.add(img);
                    });
                }
            });
        }
        return Array.from(uniqueUrls).map(src => ({ src, alt: "Portfolio" }));
    }, [projects]);

    return (
        <div className="home-page-3d">
            {/* 3D Gallery Background */}
            {galleryImages.length > 0 && (
                <div className="gallery-container fade-in-gallery">
                    <InfiniteGallery
                        images={galleryImages}
                        className="h-full w-full"
                        style={{ height: '100%', width: '100%' }}
                        speed={1.5}
                        fadeSettings={{
                            fadeIn: { start: 0.1, end: 0.3 },
                            fadeOut: { start: 0.7, end: 0.9 }
                        }}
                    />
                </div>
            )}

            {/* Title Overlay */}
            <div className="title-overlay">
                <h1 className="serif italic fade-in-title main-title">
                    {settings.homeTitle || settings.name || 'Bharadwaj'}
                </h1>
            </div>

            {/* Footer */}
            <div className="footer-overlay fade-in-gallery">
                <p>Scroll / Drag to Explore</p>
            </div>
        </div>
    );
};

export default Home;
