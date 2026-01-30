// ===================================================
// ScamShield - Header Component
// ===================================================

import React from 'react';

interface HeaderProps {
    children?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ children }) => {
    return (
        <header className="header" role="banner">
            <div className="header__logo">
                <span className="header__logo-icon" role="img" aria-label="Shield">
                    🛡️
                </span>
                <span>ScamShield</span>
            </div>

            <div className="header__actions">
                {children}
                <div className="header__status" aria-live="polite">
                    <span className="header__status-dot" aria-hidden="true"></span>
                    <span>Protection Active</span>
                </div>
            </div>
        </header>
    );
};
