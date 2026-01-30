// ===================================================
// ScamShield - Explanation Panel Component
// Shows detected rules and recommended next steps
// ===================================================

import React from 'react';
import type { AnalysisResult } from '../../types';
import { Tooltip } from '../Tooltip';

interface ExplanationPanelProps {
    result: AnalysisResult | null;
}

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({ result }) => {
    if (!result || (result.detectedRules.length === 0 && result.score === 0)) {
        return null;
    }

    return (
        <div className="card explanation-panel">
            <div className="card__header">
                <span className="card__icon" role="img" aria-hidden="true">
                    📋
                </span>
                <h2 className="card__title">Analysis Details</h2>
            </div>

            <div className="explanation-content">
                {/* Detected Rules */}
                <div className="explanation-section">
                    <h3 className="explanation-section__title">
                        <span className="explanation-section__title-icon">🚩</span>
                        Detected Indicators
                    </h3>

                    {result.detectedRules.length > 0 ? (
                        <ul className="rules-list" role="list">
                            {result.detectedRules.map((rule) => (
                                <li key={rule.id} className="rules-list__item">
                                    <span className="rules-list__icon" aria-hidden="true">⚠️</span>
                                    <div>
                                        <Tooltip content={rule.description} position="right">
                                            <strong style={{ cursor: 'help' }}>{rule.name}</strong>
                                        </Tooltip>
                                        <br />
                                        <span style={{ color: 'var(--color-secondary)', fontSize: '12px' }}>
                                            {rule.source}
                                        </span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p style={{ color: 'var(--color-secondary)', fontSize: '14px' }}>
                            No concerning patterns detected.
                        </p>
                    )}
                </div>

                {/* Next Steps */}
                <div className="explanation-section">
                    <h3 className="explanation-section__title">
                        <span className="explanation-section__title-icon">✅</span>
                        Recommended Actions
                    </h3>

                    <ul className="next-steps-list" role="list">
                        {result.nextSteps.map((step) => (
                            <li key={step.id} className="next-steps-list__item">
                                <span className="next-steps-list__icon" aria-hidden="true">
                                    {step.priority === 'high' ? '🔴' : step.priority === 'medium' ? '🟡' : '🟢'}
                                </span>
                                <span>{step.action}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};
