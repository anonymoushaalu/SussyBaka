// ===================================================
// SussyBaka - Home Page
// Main scanning and detection interface
// ===================================================

import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { InputPanel } from '../components/InputPanel/InputPanel';
import { RiskPanel } from '../components/RiskPanel/RiskPanel';
import { ExplanationPanel } from '../components/ExplanationPanel/ExplanationPanel';
import { QuestionsPanel } from '../components/QuestionsPanel/QuestionsPanel';
import { FactRotator } from '../components/FactRotator';
import { HistoryPanel } from '../components/HistoryPanel';
import { useAnalysis } from '../hooks/useAnalysis';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAppContext } from '../context/AppContext';
import type { InputType, AnalysisResult } from '../types';

export const HomePage: React.FC = () => {
    const { isAnalyzing, result, analyze, setResult } = useAnalysis();
    const { history, clearHistory } = useLocalStorage();
    const { setAnalysisResult, setHasScanned } = useAppContext();
    const [appSource, setAppSource] = useState<string>('');
    const [showPasteHint, setShowPasteHint] = useState(false);
    const location = useLocation();

    // Check if user came from About page with paste hint
    useEffect(() => {
        if (location.state?.showPasteHint) {
            setShowPasteHint(true);
            // Clear the state so it doesn't persist on refresh
            window.history.replaceState({}, document.title);
            // Auto-hide after 5 seconds
            const timer = setTimeout(() => setShowPasteHint(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [location.state]);

    const handleAnalyze = async (text: string, inputType: InputType, source: string) => {
        setShowPasteHint(false);
        const analysisResult = await analyze(text, inputType);
        setAnalysisResult(analysisResult);
        setHasScanned(true);
        setAppSource(source);
    };

    const handleHistorySelect = (analysis: AnalysisResult) => {
        setResult(analysis);
        setAnalysisResult(analysis);
        setHasScanned(true);
    };

    return (
        <div className="home-page">
            <FactRotator />

            {/* Paste hint notification */}
            {showPasteHint && (
                <div className="paste-hint">
                    <div className="paste-hint__content">
                        <span className="paste-hint__icon">📋</span>
                        <span className="paste-hint__text">
                            <strong>Ready to paste!</strong> Select an app source below, then paste your suspicious message.
                        </span>
                        <button 
                            className="paste-hint__close" 
                            onClick={() => setShowPasteHint(false)}
                            aria-label="Dismiss"
                        >
                            ✕
                        </button>
                    </div>
                </div>
            )}

            <HistoryPanel
                analyses={history}
                onSelect={handleHistorySelect}
                onClear={clearHistory}
            />

            <main className="main-content">
                <InputPanel
                    onAnalyze={handleAnalyze}
                    isAnalyzing={isAnalyzing}
                />
                <div className="main-right-stack">
                    <RiskPanel result={result} appSource={appSource} />
                    <QuestionsPanel result={result} />
                </div>
                <ExplanationPanel result={result} />
            </main>
        </div>
    );
};
