// ===================================================
// ScamShield - Analysis Hook
// ===================================================

import { useState, useCallback } from 'react';
import type { AnalysisResult, InputType } from '../types';
import { analyzeText } from '../engine/rulesEngine';
import { useLocalStorage } from './useLocalStorage';

export const useAnalysis = () => {
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const { saveAnalysis } = useLocalStorage();

    const analyze = useCallback(
        async (text: string, inputType: InputType = 'text') => {
            setIsAnalyzing(true);

            // Simulate processing time for better UX feedback
            await new Promise((resolve) => setTimeout(resolve, 500));

            const analysisResult = analyzeText(text, inputType);
            setResult(analysisResult);
            saveAnalysis(analysisResult);
            setIsAnalyzing(false);

            return analysisResult;
        },
        [saveAnalysis]
    );

    const reset = useCallback(() => {
        setResult(null);
        setIsAnalyzing(false);
    }, []);

    return {
        isAnalyzing,
        result,
        analyze,
        reset,
        setResult,
    };
};
