// ===================================================
// ScamShield - Type Definitions
// ===================================================

export type RiskLevel = 'safe' | 'caution' | 'danger';

export type InputType = 'text' | 'audio' | 'image';

export interface RedFlag {
    id: string;
    label: string;
    weight: number;
    description: string;
    matchedText?: string;
}

export interface DetectedRule {
    id: string;
    name: string;
    description: string;
    source: string;
}

export interface NextStep {
    id: string;
    action: string;
    priority: 'high' | 'medium' | 'low';
}

export interface AnalysisResult {
    id: string;
    timestamp: number;
    inputType: InputType;
    originalInput: string;
    processedText: string;
    score: number;
    confidence: number;
    riskLevel: RiskLevel;
    flags: RedFlag[];
    detectedRules: DetectedRule[];
    nextSteps: NextStep[];
    narrative: string;
}

export interface ScamPattern {
    id: string;
    name: string;
    patterns: RegExp[];
    weight: number;
    description: string;
    category: string;
}

export interface AnalysisHistory {
    analyses: AnalysisResult[];
    lastUpdated: number;
}
