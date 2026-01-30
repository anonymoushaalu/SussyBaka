// ===================================================
// SussyBaka - Risk Panel Component
// Displays score, confidence, and red flags
// ===================================================

import React from 'react';
import type { AnalysisResult } from '../../types';
import { Tooltip } from '../Tooltip';

interface RiskPanelProps {
    result: AnalysisResult | null;
    appSource?: string;
}

const APP_SOURCE_NAMES: Record<string, string> = {
    whatsapp: 'WhatsApp',
    messages: 'Messages/SMS',
    facebook: 'Facebook',
    instagram: 'Instagram',
    twitter: 'X/Twitter',
    telegram: 'Telegram',
    email: 'Email',
    other: 'Other App',
};

const CircularScore: React.FC<{ score: number; riskLevel: string }> = ({
    score,
    riskLevel,
}) => {
    const radius = 78;
    const circumference = 2 * Math.PI * radius;
    const progress = (score / 100) * circumference;
    const dashOffset = circumference - progress;

    return (
        <div className="circular-score" role="img" aria-label={`Risk score: ${score} out of 100`}>
            <svg className="circular-score__svg" viewBox="0 0 180 180" width="180" height="180">
                <circle className="circular-score__bg" cx="90" cy="90" r={radius} />
                <circle
                    className={`circular-score__progress circular-score__progress--${riskLevel}`}
                    cx="90"
                    cy="90"
                    r={radius}
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                />
            </svg>
            <div className="circular-score__content">
                <span className="circular-score__value" style={{ color: `var(--color-${riskLevel === 'safe' ? 'safe' : riskLevel === 'caution' ? 'caution' : 'danger'})` }}>
                    {score}
                </span>
                <span className="circular-score__label">Risk Score</span>
            </div>
        </div>
    );
};

const ConfidenceMeter: React.FC<{ confidence: number }> = ({ confidence }) => (
    <div className="confidence-meter" aria-label={`Confidence: ${confidence}%`}>
        <span>Confidence</span>
        <div className="confidence-meter__bar">
            <div
                className="confidence-meter__fill"
                style={{ width: `${confidence}%` }}
            />
        </div>
        <span>{confidence}%</span>
    </div>
);

const EmptyState: React.FC = () => (
    <div className="empty-state">
        <span className="empty-state__icon" role="img" aria-hidden="true">
            �
        </span>
        <h3 className="empty-state__title">Looking for Sus...</h3>
        <p className="empty-state__text">
            Select where you received the message, paste the text, and let's find out if it's sus!
        </p>
    </div>
);

export const RiskPanel: React.FC<RiskPanelProps> = ({ result, appSource }) => {
    if (!result) {
        return (
            <div className="card risk-panel">
                <EmptyState />
            </div>
        );
    }

    const getRiskLabel = () => {
        if (result.riskLevel === 'safe') return '✅ Not Sus';
        if (result.riskLevel === 'caution') return '🤔 Kinda Sus';
        return '🚨 VERY SUS!';
    };

    return (
        <div className="card risk-panel" aria-live="polite">
            {appSource && APP_SOURCE_NAMES[appSource] && (
                <div className="source-badge">
                    📱 Message from: <strong>{APP_SOURCE_NAMES[appSource]}</strong>
                </div>
            )}
            
            <CircularScore score={result.score} riskLevel={result.riskLevel} />

            <ConfidenceMeter confidence={result.confidence} />

            <div
                className="risk-label"
                style={{
                    fontSize: 'var(--font-size-heading)',
                    fontWeight: 600,
                    marginTop: 'var(--spacing-sm)'
                }}
                aria-label={`Risk level: ${result.riskLevel}`}
            >
                {getRiskLabel()}
            </div>

            {result.flags.length > 0 && (
                <div className="flag-chips" role="list" aria-label="Detected red flags">
                    {result.flags.map((flag) => (
                        <Tooltip key={flag.id} content={flag.description} position="bottom">
                            <span
                                className="flag-chip"
                                role="listitem"
                                tabIndex={0}
                            >
                                <span className="flag-chip__icon">⚠️</span>
                                {flag.label}
                            </span>
                        </Tooltip>
                    ))}
                </div>
            )}

            <p style={{
                textAlign: 'center',
                color: 'var(--color-secondary)',
                fontSize: 'var(--font-size-small)',
                marginTop: 'var(--spacing-md)',
                lineHeight: 1.5
            }}>
                {result.narrative}
            </p>
        </div>
    );
};
