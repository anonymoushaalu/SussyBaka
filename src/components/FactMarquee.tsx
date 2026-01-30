// ===================================================
// ScamShield - Fact Marquee Component
// Educational auto-scrolling facts with accessibility
// ===================================================

import React from 'react';
import { SCAM_FACTS } from '../engine/patterns';

export const FactMarquee: React.FC = () => {
    // Duplicate facts for seamless loop
    const duplicatedFacts = [...SCAM_FACTS, ...SCAM_FACTS];

    return (
        <div
            className="fact-marquee"
            role="marquee"
            aria-label="Scam awareness facts"
            tabIndex={0}
        >
            <div className="fact-marquee__track">
                {duplicatedFacts.map((fact, index) => (
                    <span key={index} className="fact-marquee__item">
                        {fact}
                    </span>
                ))}
            </div>
        </div>
    );
};
