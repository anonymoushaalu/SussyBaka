// ===================================================
// SussyBaka - Global App Context
// ===================================================

import { createContext, useContext, useState, type ReactNode } from 'react';
import type { AnalysisResult } from '../types';

interface AppContextType {
    analysisResult: AnalysisResult | null;
    setAnalysisResult: (result: AnalysisResult | null) => void;
    hasScanned: boolean;
    setHasScanned: (scanned: boolean) => void;
    isTransitioning: boolean;
    setIsTransitioning: (transitioning: boolean) => void;
    currentFact: string;
    setCurrentFact: (fact: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
    const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
    const [hasScanned, setHasScanned] = useState(false);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [currentFact, setCurrentFact] = useState('');

    return (
        <AppContext.Provider value={{
            analysisResult,
            setAnalysisResult,
            hasScanned,
            setHasScanned,
            isTransitioning,
            setIsTransitioning,
            currentFact,
            setCurrentFact,
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within AppProvider');
    }
    return context;
};
