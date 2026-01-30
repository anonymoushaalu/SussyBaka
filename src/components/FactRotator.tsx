// ===================================================
// SussyBaka - Fact Rotator Component
// Shows one fact every 6 seconds
// ===================================================

import React, { useState, useEffect } from 'react';
import { GENERAL_FACTS, getScamFacts } from '../data/facts';
import { useAppContext } from '../context/AppContext';

export const FactRotator: React.FC = () => {
    const { analysisResult, hasScanned } = useAppContext();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(true);
    const [facts, setFacts] = useState<string[]>(GENERAL_FACTS);

    // Update facts based on scan results
    useEffect(() => {
        if (hasScanned && analysisResult && analysisResult.flags.length > 0) {
            const detectedPatterns = analysisResult.flags.map(f => f.id);
            const relevantFacts = getScamFacts(detectedPatterns);
            setFacts(relevantFacts);
            setCurrentIndex(0);
        } else {
            setFacts(GENERAL_FACTS);
        }
    }, [hasScanned, analysisResult]);

    // Rotate facts every 6 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            // Fade out
            setIsVisible(false);
            
            // Change fact after fade out
            setTimeout(() => {
                setCurrentIndex(prev => (prev + 1) % facts.length);
                // Fade in
                setIsVisible(true);
            }, 500);
        }, 6000);

        return () => clearInterval(interval);
    }, [facts.length]);

    return (
        <div className="fact-rotator" role="region" aria-live="polite" aria-label="Scam awareness facts">
            <div className={`fact-rotator__content ${isVisible ? 'fact-rotator__content--visible' : ''}`}>
                <span className="fact-rotator__icon">💡</span>
                <p className="fact-rotator__text">{facts[currentIndex]}</p>
            </div>
            <div className="fact-rotator__progress">
                <div className="fact-rotator__progress-bar" key={currentIndex}></div>
            </div>
        </div>
    );
};
