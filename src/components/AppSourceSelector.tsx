// ===================================================
// SussyBaka - App Source Selector
// Ask user which app the message is from
// ===================================================

import React from 'react';

interface AppSourceSelectorProps {
    selectedSource: string;
    onSourceChange: (source: string) => void;
}

const APP_SOURCES = [
    { id: 'whatsapp', name: 'WhatsApp', icon: '💬', color: '#25D366' },
    { id: 'messages', name: 'Messages/SMS', icon: '📱', color: '#34C759' },
    { id: 'facebook', name: 'Facebook', icon: '👤', color: '#1877F2' },
    { id: 'instagram', name: 'Instagram', icon: '📸', color: '#E4405F' },
    { id: 'twitter', name: 'X/Twitter', icon: '🐦', color: '#1DA1F2' },
    { id: 'telegram', name: 'Telegram', icon: '✈️', color: '#0088CC' },
    { id: 'email', name: 'Email', icon: '📧', color: '#EA4335' },
    { id: 'other', name: 'Other', icon: '🌐', color: '#6B7280' },
];

export const AppSourceSelector: React.FC<AppSourceSelectorProps> = ({
    selectedSource,
    onSourceChange,
}) => {
    return (
        <div className="app-source-selector">
            <label className="app-source-selector__label">
                <span className="app-source-selector__icon">📲</span>
                Where did you receive this message?
            </label>
            <div className="app-source-grid">
                {APP_SOURCES.map((source) => (
                    <button
                        key={source.id}
                        type="button"
                        className={`app-source-btn ${selectedSource === source.id ? 'app-source-btn--selected' : ''}`}
                        onClick={() => onSourceChange(source.id)}
                        style={{
                            '--source-color': source.color,
                        } as React.CSSProperties}
                    >
                        <span className="app-source-btn__icon">{source.icon}</span>
                        <span className="app-source-btn__name">{source.name}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};
