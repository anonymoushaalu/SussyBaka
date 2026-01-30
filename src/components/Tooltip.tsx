// ===================================================
// ScamShield - Tooltip Component
// ===================================================

import React, { useState } from 'react';

interface TooltipProps {
    content: string;
    children: React.ReactNode;
    position?: 'top' | 'bottom' | 'left' | 'right';
}

export const Tooltip: React.FC<TooltipProps> = ({ 
    content, 
    children, 
    position = 'top' 
}) => {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <div 
            className="tooltip-wrapper"
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
            onFocus={() => setIsVisible(true)}
            onBlur={() => setIsVisible(false)}
        >
            {children}
            {isVisible && (
                <div className={`tooltip tooltip--${position}`} role="tooltip">
                    {content}
                </div>
            )}
        </div>
    );
};
