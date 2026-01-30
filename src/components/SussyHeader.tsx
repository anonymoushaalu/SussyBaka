// ===================================================
// SussyBaka - Header Component with Logo
// ===================================================

import React from 'react';
import { Navigation } from './Navigation';
import { ThemeToggle } from './ThemeToggle';

interface SussyHeaderProps {
    theme: 'light' | 'dark';
    onThemeToggle: () => void;
}

export const SussyHeader: React.FC<SussyHeaderProps> = ({ theme, onThemeToggle }) => {
    return (
        <header className="sussy-header" role="banner">
            <div className="sussy-header__brand">
                <div className="sussy-header__logo">
                    <span className="sussy-header__title">SussyBaka</span>
                    <span className="sussy-header__subtitle">Scam Detective</span>
                </div>
                <div className="sussy-header__mascot">
                    {/* Sussy Baka character - using emoji/CSS art */}
                    <div className="sussy-mascot">
                        <div className="sussy-mascot__body">
                            <div className="sussy-mascot__visor"></div>
                        </div>
                        <div className="sussy-mascot__shadow"></div>
                    </div>
                </div>
            </div>

            <Navigation />

            <div className="sussy-header__actions">
                <ThemeToggle theme={theme} onToggle={onThemeToggle} />
                <div className="sussy-header__status">
                    <span className="status-dot"></span>
                    <span>Sus Detection Active</span>
                </div>
            </div>
        </header>
    );
};
