import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar: React.FC = () => {
    const { pathname } = useLocation();
    const isHome = pathname === '/';

    return (
        <nav className="navbar">
            <div className="nav-container">
                {!isHome ? (
                    <NavLink to="/" className="nav-logo mono">
                        BHARADWAJ
                    </NavLink>
                ) : <div />} {/* Placeholder to keep layout spacing if needed, or just nothing */}

                <div className="nav-links mono">
                    <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
                        Home
                    </NavLink>
                    <NavLink to="/projects" className={({ isActive }) => isActive ? 'active' : ''}>
                        Projects
                    </NavLink>
                    <NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>
                        Contact
                    </NavLink>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
