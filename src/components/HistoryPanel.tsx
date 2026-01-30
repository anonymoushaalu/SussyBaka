// ===================================================
// ScamShield - History Panel Component
// Shows past analyses with filtering
// ===================================================

import React, { useState } from 'react';
import type { AnalysisResult } from '../types';

interface HistoryPanelProps {
    analyses: AnalysisResult[];
    onSelect: (analysis: AnalysisResult) => void;
    onClear: () => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ analyses, onSelect, onClear }) => {
    const [filter, setFilter] = useState<'all' | 'safe' | 'caution' | 'danger'>('all');
    const [isExpanded, setIsExpanded] = useState(false);

    const filteredAnalyses = analyses.filter(a => 
        filter === 'all' || a.riskLevel === filter
    ).slice(0, 10);

    const getRiskIcon = (level: string) => {
        if (level === 'safe') return '✅';
        if (level === 'caution') return '⚠️';
        return '🚨';
    };

    const formatDate = (timestamp: number) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        
        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
        return date.toLocaleDateString();
    };

    if (analyses.length === 0) return null;

    return (
        <div className="history-panel">
            <div className="history-panel__header">
                <button
                    className="history-panel__toggle"
                    onClick={() => setIsExpanded(!isExpanded)}
                    aria-expanded={isExpanded}
                >
                    <span className="history-panel__icon">📜</span>
                    <span className="history-panel__title">
                        History ({analyses.length})
                    </span>
                    <span className={`history-panel__arrow ${isExpanded ? 'history-panel__arrow--up' : ''}`}>
                        ▼
                    </span>
                </button>
            </div>

            {isExpanded && (
                <div className="history-panel__content">
                    <div className="history-panel__filters">
                        {(['all', 'safe', 'caution', 'danger'] as const).map(level => (
                            <button
                                key={level}
                                className={`history-filter ${filter === level ? 'history-filter--active' : ''}`}
                                onClick={() => setFilter(level)}
                            >
                                {level === 'all' ? 'All' : level.charAt(0).toUpperCase() + level.slice(1)}
                            </button>
                        ))}
                    </div>

                    <div className="history-list" role="list">
                        {filteredAnalyses.map((analysis) => (
                            <button
                                key={analysis.id}
                                className="history-item"
                                onClick={() => {
                                    onSelect(analysis);
                                    setIsExpanded(false);
                                }}
                                role="listitem"
                            >
                                <div className="history-item__header">
                                    <span className="history-item__risk">
                                        {getRiskIcon(analysis.riskLevel)} {analysis.score}
                                    </span>
                                    <span className="history-item__time">
                                        {formatDate(analysis.timestamp)}
                                    </span>
                                </div>
                                <p className="history-item__preview">
                                    {analysis.processedText.slice(0, 80)}
                                    {analysis.processedText.length > 80 ? '...' : ''}
                                </p>
                            </button>
                        ))}
                    </div>

                    <button
                        className="history-panel__clear"
                        onClick={onClear}
                        aria-label="Clear history"
                    >
                        Clear All History
                    </button>
                </div>
            )}
        </div>
    );
};
