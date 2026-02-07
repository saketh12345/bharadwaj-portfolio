import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, ArrowRight } from 'lucide-react';
import { useApp } from '../App';
import { useProjects, type Project } from '../context/ProjectContext';
import LoadingSpinner from '../components/LoadingSpinner';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const Projects: React.FC = () => {
    const { projects, loading } = useProjects();
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const modalRef = useRef<HTMLDivElement>(null);
    const modalContentRef = useRef<HTMLDivElement>(null);

    const { isSplashComplete } = useApp();

    useEffect(() => {
        if (!isSplashComplete) return;

        // Ensure cards are visible first
        gsap.set('.project-card', { opacity: 1 });

        const tl = gsap.timeline();

        tl.from('.projects-header > *', {
            y: 30,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out'
        }).from('.project-card', {
            y: 50,
            scale: 0.95,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out'
        }, '-=0.5');

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, [isSplashComplete, projects]);

    const openProject = (project: Project) => {
        setSelectedProject(project);

        // Animate modal container
        if (modalRef.current) {
            gsap.to(modalRef.current, {
                autoAlpha: 1,
                duration: 0.5,
                ease: 'power3.out'
            });
        }
    };

    // Animate content when selectedProject changes and DOM is ready
    useEffect(() => {
        if (selectedProject && modalContentRef.current) {
            // Use requestAnimationFrame to ensure DOM is fully rendered
            requestAnimationFrame(() => {
                const children = modalContentRef.current?.querySelectorAll(':scope > *');
                if (children && children.length > 0) {
                    gsap.fromTo(children,
                        { y: 30, opacity: 0 },
                        {
                            y: 0,
                            opacity: 1,
                            stagger: 0.1,
                            duration: 0.8,
                            ease: 'power3.out',
                            delay: 0.2
                        }
                    );
                }
            });
        }
    }, [selectedProject]);

    const closeProject = () => {
        if (modalRef.current) {
            gsap.to(modalRef.current, {
                autoAlpha: 0,
                duration: 0.4,
                ease: 'power3.in',
                onComplete: () => {
                    setSelectedProject(null);
                }
            });
        }
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && selectedProject) {
                closeProject();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedProject]);

    return (
        <div className="projects-page container">
            <header className="projects-header">
                <h1 className="serif">Works</h1>
                <p className="mono">Selected Projects 2022 — 2024</p>
            </header>

            {loading ? (
                <LoadingSpinner message="Loading projects..." />
            ) : projects.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                    <p className="mono" style={{ color: 'var(--text-secondary)' }}>
                        No projects yet. Add your first project from the admin panel.
                    </p>
                </div>
            ) : (
                <div className="projects-grid">
                    {projects.map((project) => (
                        <div key={project.id} className="project-card" onClick={() => openProject(project)}>
                            <div className="project-image-wrapper">
                                <img src={project.coverImage} alt={project.title} className="project-img" />
                                <div className="project-overlay">
                                    <span className="mono">{project.category}</span>
                                    <h3>{project.title}</h3>
                                    <div className="view-project mono">
                                        View Project <ArrowRight size={14} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="project-modal" ref={modalRef} data-lenis-prevent style={{ opacity: 0, visibility: 'hidden' }}>
                {selectedProject && (
                    <div className="modal-container">
                        <button className="close-btn" onClick={closeProject}>
                            <X size={32} />
                        </button>
                        <div className="modal-content" ref={modalContentRef}>
                            <div className="modal-text">
                                <span className="mono category-label">{selectedProject.category}</span>
                                <h2 className="serif">{selectedProject.title}</h2>
                                <p className="project-summary">{selectedProject.summary}</p>
                            </div>
                            <div className="modal-gallery">
                                {selectedProject.images.map((img, idx) => (
                                    <div key={idx} className="gallery-item">
                                        <img src={img} alt={`${selectedProject.title} ${idx}`} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Projects;
