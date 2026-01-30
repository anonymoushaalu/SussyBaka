// ===================================================
// SussyBaka - Navigation Component
// ===================================================

import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { GENERAL_FACTS } from '../data/facts';

interface NavItem {
    path: string;
    label: string;
    icon: string;
}

const NAV_ITEMS: NavItem[] = [
    { path: '/', label: 'HOME', icon: '🏠' },
    { path: '/about', label: 'ABOUT', icon: '📖' },
    { path: '/documentation', label: 'DOCUMENTATION', icon: '📚' },
];

export const Navigation: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { setIsTransitioning, setCurrentFact } = useAppContext();

    const handleNavClick = (path: string) => {
        if (location.pathname === path) return;

        // Set a random fact for the transition
        const randomFact = GENERAL_FACTS[Math.floor(Math.random() * GENERAL_FACTS.length)];
        setCurrentFact(randomFact);
        
        // Start transition
        setIsTransitioning(true);

        // Navigate after delay
        setTimeout(() => {
            navigate(path);
            setTimeout(() => {
                setIsTransitioning(false);
            }, 1500);
        }, 500);
    };

    return (
        <nav className="main-nav" role="navigation">
            {NAV_ITEMS.map((item) => (
                <button
                    key={item.path}
                    className={`nav-item ${location.pathname === item.path ? 'nav-item--active' : ''}`}
                    onClick={() => handleNavClick(item.path)}
                    aria-current={location.pathname === item.path ? 'page' : undefined}
                >
                    <span className="nav-item__icon">{item.icon}</span>
                    <span className="nav-item__label">{item.label}</span>
                </button>
            ))}
        </nav>
    );
};
