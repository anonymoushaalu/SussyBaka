// ===================================================
// ScamShield - Rules Engine
// Core scam detection and risk scoring logic
// ===================================================

import type {
    AnalysisResult,
    RedFlag,
    DetectedRule,
    NextStep,
    RiskLevel,
    InputType,
} from '../types';
import { SCAM_PATTERNS } from './patterns';

// Generate unique ID
const generateId = (): string => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Determine risk level from score
const getRiskLevel = (score: number): RiskLevel => {
    if (score < 30) return 'safe';
    if (score < 70) return 'caution';
    return 'danger';
};

// Generate risk narrative based on analysis
const generateNarrative = (score: number, flags: RedFlag[]): string => {
    if (score === 0) {
        return 'This content appears safe. No scam indicators were detected.';
    }

    if (score < 30) {
        return 'This content shows minimal risk indicators. Always exercise caution with unfamiliar messages.';
    }

    if (score < 70) {
        const flagNames = flags.slice(0, 2).map(f => f.label).join(' and ');
        return `Caution advised. This content contains ${flagNames} which are common in scam attempts. Verify the source before taking any action.`;
    }

    const flagNames = flags.slice(0, 3).map(f => f.label).join(', ');
    return `High risk detected! Multiple scam indicators found: ${flagNames}. Do NOT share personal information or send money. This is likely a scam attempt.`;
};

// Generate recommended next steps based on detected flags
const generateNextSteps = (flags: RedFlag[], score: number): NextStep[] => {
    const steps: NextStep[] = [];

    if (score >= 70) {
        steps.push({
            id: generateId(),
            action: 'Do NOT respond to this message or click any links',
            priority: 'high',
        });
        steps.push({
            id: generateId(),
            action: 'Report this to the platform or your IT security team',
            priority: 'high',
        });
    }

    const hasPayment = flags.some(f => f.id === 'payment');
    if (hasPayment) {
        steps.push({
            id: generateId(),
            action: 'Never send money via gift cards, wire transfer, or cryptocurrency',
            priority: 'high',
        });
    }

    const hasPersonalInfo = flags.some(f => f.id === 'personal-info');
    if (hasPersonalInfo) {
        steps.push({
            id: generateId(),
            action: 'Do not share passwords, PINs, or verification codes',
            priority: 'high',
        });
    }

    const hasSuspiciousUrl = flags.some(f => f.id === 'suspicious-url');
    if (hasSuspiciousUrl) {
        steps.push({
            id: generateId(),
            action: 'Manually type the official website URL instead of clicking links',
            priority: 'medium',
        });
    }

    const hasImpersonation = flags.some(f => f.id === 'impersonation' || f.id === 'unknown-sender');
    if (hasImpersonation) {
        steps.push({
            id: generateId(),
            action: 'Call the organization directly using their official number from their website',
            priority: 'medium',
        });
    }

    if (score >= 30 && score < 70) {
        steps.push({
            id: generateId(),
            action: 'Verify the sender through a trusted, separate communication channel',
            priority: 'medium',
        });
    }

    if (steps.length === 0) {
        steps.push({
            id: generateId(),
            action: 'This content appears safe, but always stay vigilant',
            priority: 'low',
        });
    }

    return steps.slice(0, 5); // Max 5 steps
};

// Calculate confidence based on text length and pattern matches
const calculateConfidence = (text: string, matchCount: number): number => {
    // Base confidence on text length
    const lengthFactor = Math.min(text.length / 100, 1) * 30;

    // More matches = higher confidence in the score
    const matchFactor = Math.min(matchCount * 15, 50);

    // Minimum baseline confidence
    const baseline = 20;

    return Math.min(Math.round(baseline + lengthFactor + matchFactor), 99);
};

// Main analysis function
export const analyzeText = (
    text: string,
    inputType: InputType = 'text'
): AnalysisResult => {
    const normalizedText = text.trim();

    if (!normalizedText) {
        return {
            id: generateId(),
            timestamp: Date.now(),
            inputType,
            originalInput: text,
            processedText: normalizedText,
            score: 0,
            confidence: 0,
            riskLevel: 'safe',
            flags: [],
            detectedRules: [],
            nextSteps: [{
                id: generateId(),
                action: 'Enter some content to analyze',
                priority: 'low',
            }],
            narrative: 'No content provided for analysis.',
        };
    }

    const flags: RedFlag[] = [];
    const detectedRules: DetectedRule[] = [];
    let totalScore = 0;
    let matchCount = 0;

    // Check each pattern category
    for (const pattern of SCAM_PATTERNS) {
        let patternMatched = false;
        let bestMatch = '';
        
        for (const regex of pattern.patterns) {
            const match = normalizedText.match(regex);
            if (match) {
                patternMatched = true;
                if (match[0].length > bestMatch.length) {
                    bestMatch = match[0];
                }
            }
        }
        
        if (patternMatched && !flags.some(f => f.id === pattern.id)) {
            matchCount++;
            
            flags.push({
                id: pattern.id,
                label: pattern.name,
                weight: pattern.weight,
                description: pattern.description,
                matchedText: bestMatch,
            });

            detectedRules.push({
                id: pattern.id,
                name: pattern.name,
                description: pattern.description,
                source: `Matched: "${bestMatch}"`,
            });

            totalScore += pattern.weight;
        }
    }

    // Apply multiplier for multiple pattern matches (compound risk)
    // 2 patterns = 1.2x, 3 patterns = 1.4x, 4+ patterns = 1.6x+
    const multiplier = matchCount >= 4 ? 1.6 + (matchCount - 4) * 0.1 : 
                       matchCount === 3 ? 1.4 : 
                       matchCount === 2 ? 1.2 : 1;
    
    totalScore = Math.round(totalScore * multiplier);

    // Cap score at 100
    const finalScore = Math.min(totalScore, 100);
    const riskLevel = getRiskLevel(finalScore);
    const confidence = calculateConfidence(normalizedText, flags.length);
    const narrative = generateNarrative(finalScore, flags);
    const nextSteps = generateNextSteps(flags, finalScore);

    return {
        id: generateId(),
        timestamp: Date.now(),
        inputType,
        originalInput: text,
        processedText: normalizedText,
        score: finalScore,
        confidence,
        riskLevel,
        flags,
        detectedRules,
        nextSteps,
        narrative,
    };
};

// Export for testing
export { getRiskLevel, generateNarrative, generateNextSteps };
