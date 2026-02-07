import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import './SplashScreen.css';

interface SplashScreenProps {
    onComplete: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
    useEffect(() => {
        const ctx = gsap.context(() => {
            // Smoke effect loop - standalone
            gsap.to('#smoke-filter feTurbulence', {
                attr: { baseFrequency: '0.01 0.05' },
                duration: 3,
                ease: 'none',
                repeat: -1
            });

            // Main timeline for sequence
            const tl = gsap.timeline({
                onComplete: () => {
                    onComplete();
                }
            });

            tl.to('.splash-name', {
                opacity: 1,
                filter: 'blur(0px)',
                scale: 1,
                duration: 2,
                ease: 'power2.out',
            })
                .to('.splash-screen', {
                    opacity: 0,
                    duration: 1.2,
                    ease: 'power4.inOut',
                    delay: 1
                })
                .set('.splash-screen', { display: 'none' });
        });

        return () => ctx.revert();
    }, [onComplete]);

    return (
        <div className="splash-screen">
            <svg style={{ position: 'absolute', width: 0, height: 0 }}>
                <filter id="smoke-filter">
                    <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="5" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="20" />
                </filter>
            </svg>
            <div className="splash-content">
                <h1 className="splash-name" style={{ filter: 'url(#smoke-filter) blur(10px)', opacity: 0, transform: 'scale(1.1)' }}>
                    BHARADWAJ
                </h1>
            </div>
        </div>
    );
};

export default SplashScreen;
