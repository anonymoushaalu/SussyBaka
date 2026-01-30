// ===================================================
// ScamShield - LocalStorage Hook
// ===================================================

import { useState, useEffect } from 'react';
import type { AnalysisHistory, AnalysisResult } from '../types';

const STORAGE_KEY = 'scamshield_history';
const MAX_HISTORY_ITEMS = 50;

export const useLocalStorage = () => {
    const [history, setHistory] = useState<AnalysisHistory>({
        analyses: [],
        lastUpdated: Date.now(),
    });

    // Load history from localStorage on mount
    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored) as AnalysisHistory;
                setHistory(parsed);
            }
        } catch (error) {
            console.error('Failed to load history from localStorage:', error);
        }
    }, []);

    // Save analysis to history
    const saveAnalysis = (result: AnalysisResult) => {
        if (result.score === 0 && result.processedText === '') {
            return; // Don't save empty analyses
        }

        setHistory((prev) => {
            const newAnalyses = [result, ...prev.analyses].slice(0, MAX_HISTORY_ITEMS);
            const newHistory = {
                analyses: newAnalyses,
                lastUpdated: Date.now(),
            };

            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
            } catch (error) {
                console.error('Failed to save to localStorage:', error);
            }

            return newHistory;
        });
    };

    // Clear all history
    const clearHistory = () => {
        setHistory({
            analyses: [],
            lastUpdated: Date.now(),
        });
        localStorage.removeItem(STORAGE_KEY);
    };

    // Get recent analyses
    const getRecentAnalyses = (count: number = 10): AnalysisResult[] => {
        return history.analyses.slice(0, count);
    };

    return {
        history: history.analyses,
        saveAnalysis,
        clearHistory,
        getRecentAnalyses,
    };
};
