import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { Instagram, Mail, Phone, MessageCircle } from 'lucide-react';
import './Contact.css';
import { useContactSettings } from '../context/ContactContext';

const Contact: React.FC = () => {
    const { settings } = useContactSettings();

    useEffect(() => {
        // Ensure everything is visible first
        gsap.set('.profile-photo-wrapper, .profile-content > *, .social-icon', { opacity: 1 });

        const tl = gsap.timeline({ delay: 0.3 });
        tl.from('.profile-photo-wrapper', {
            y: 30,
            scale: 0.95,
            duration: 1.2,
            ease: 'power3.out'
        })
            .from('.profile-content > *', {
                y: 30,
                stagger: 0.15,
                duration: 0.8,
                ease: 'power3.out'
            }, '-=0.6')
            .from('.social-icon', {
                y: 20,
                scale: 0.9,
                stagger: 0.1,
                duration: 0.6,
                ease: 'back.out(1.7)'
            }, '-=0.4');
    }, []);

    return (
        <div className="contact-page">
            <div className="contact-container">
                {/* Photo Section */}
                <div className="profile-photo-section">
                    <div className="profile-photo-wrapper">
                        <img src={settings.profilePhoto} alt={settings.name} className="profile-photo" />
                    </div>
                </div>

                {/* Content Section */}
                <div className="profile-content">
                    <h1 className="profile-name serif">{settings.name}</h1>

                    <p className="profile-description">
                        {settings.description}
                    </p>

                    <div className="social-icons">
                        {settings.whatsapp && (
                            <a href={settings.whatsapp} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="WhatsApp">
                                <MessageCircle size={22} />
                            </a>
                        )}
                        {settings.instagram && (
                            <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
                                <Instagram size={22} />
                            </a>
                        )}
                        {settings.phone && (
                            <a href={settings.phone} className="social-icon" aria-label="Phone">
                                <Phone size={22} />
                            </a>
                        )}
                        {settings.email && (
                            <a href={settings.email} className="social-icon" aria-label="Email">
                                <Mail size={22} />
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
