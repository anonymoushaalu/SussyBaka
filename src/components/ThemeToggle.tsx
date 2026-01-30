// ===================================================
// ScamShield - Theme Toggle Button
// ===================================================

import React from 'react';

interface ThemeToggleProps {
    theme: 'light' | 'dark';
    onToggle: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onToggle }) => {
    return (
        <button
            className="theme-toggle"
            onClick={onToggle}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
            <span className="theme-toggle__icon" role="img" aria-hidden="true">
                {theme === 'light' ? '🌙' : '☀️'}
            </span>
        </button>
    );
};
