// ===================================================
// SussyBaka - Questions Panel Component
// Shows questions to ask the potential scammer
// ===================================================

import React from 'react';
import type { AnalysisResult, RedFlag } from '../../types';

interface QuestionsPanelProps {
    result: AnalysisResult | null;
}

// Questions based on detected scam categories
const QUESTION_MAP: Record<string, string[]> = {
    'urgency': [
        "Why is there such urgency? Can you explain the timeline?",
        "What happens if I don't respond immediately?",
        "Can you provide this offer again tomorrow?",
    ],
    'payment': [
        "Why can't I use a standard payment method like credit card?",
        "Can you provide an official invoice with your company details?",
        "What is your registered business address?",
        "Can I verify this payment request through your official website?",
    ],
    'personal-info': [
        "Why do you need my personal information for this?",
        "Can you provide official documentation requesting this?",
        "What is your employee ID and department?",
        "Can I call your organization directly to verify this request?",
    ],
    'suspicious-url': [
        "Why doesn't this link go to your official website?",
        "Can you send me the information through your official company email?",
        "What is the official URL of your organization?",
    ],
    'threat': [
        "Can you provide official documentation of this claim?",
        "What is your badge number or official ID?",
        "Can I contact your supervisor to verify?",
        "What is the case number for this matter?",
    ],
    'impersonation': [
        "What is your direct office phone number?",
        "Can I call you back at your official company number?",
        "What department do you work in?",
        "Can you email me from your official work email address?",
    ],
    'lottery': [
        "Which lottery organization is this from?",
        "When and where did I enter this lottery?",
        "Can you provide the official lottery license number?",
        "Why do I need to pay fees to claim a prize?",
    ],
    'money-claim': [
        "What documentation can you provide for this claim?",
        "What is the source of these funds?",
        "Why was I specifically selected?",
        "Can I verify this through official government channels?",
    ],
    'account-threat': [
        "What is the ticket/case number for this issue?",
        "Can I log into my account directly to check this?",
        "What is the official support email for your company?",
        "Can I call your support line to verify?",
    ],
    'emotional': [
        "Can we arrange a video call to discuss this?",
        "What is your full address?",
        "Can you provide identification?",
        "Why can't we meet in person?",
    ],
    'unknown-sender': [
        "How did you get my contact information?",
        "Can you verify your identity?",
        "What organization are you representing?",
    ],
    'call-to-action': [
        "Why is immediate action required?",
        "Can I take time to verify this independently?",
        "What is the official way to complete this action?",
    ],
};

// General questions applicable to most scams
const GENERAL_QUESTIONS = [
    "Can you provide official identification or credentials?",
    "What is your full name and official title?",
    "Can I call you back at an official number I find myself?",
    "Can you send this request through official postal mail?",
];

const getQuestionsForFlags = (flags: RedFlag[]): string[] => {
    const questions: Set<string> = new Set();
    
    // Add specific questions based on detected flags
    flags.forEach(flag => {
        const flagQuestions = QUESTION_MAP[flag.id];
        if (flagQuestions) {
            flagQuestions.forEach(q => questions.add(q));
        }
    });
    
    // If we don't have many questions, add some general ones
    if (questions.size < 3) {
        GENERAL_QUESTIONS.forEach(q => questions.add(q));
    }
    
    // Return max 6 questions, prioritizing specific ones
    return Array.from(questions).slice(0, 6);
};

export const QuestionsPanel: React.FC<QuestionsPanelProps> = ({ result }) => {
    // Show empty state when no result
    if (!result) {
        return (
            <div className="card questions-panel questions-panel--empty">
                <div className="card__header">
                    <span className="card__icon" role="img" aria-hidden="true">
                        ❓
                    </span>
                    <h2 className="card__title">Questions to Ask</h2>
                </div>
                <div className="questions-empty-state">
                    <span className="questions-empty-state__icon">💬</span>
                    <p className="questions-empty-state__text">
                        When you analyze a suspicious message, we'll show you questions to ask the sender to verify their identity.
                    </p>
                </div>
            </div>
        );
    }

    // Hide if message is safe
    if (result.score < 30) {
        return (
            <div className="card questions-panel questions-panel--safe">
                <div className="card__header">
                    <span className="card__icon" role="img" aria-hidden="true">
                        ✅
                    </span>
                    <h2 className="card__title">All Clear!</h2>
                </div>
                <div className="questions-empty-state">
                    <span className="questions-empty-state__icon">🛡️</span>
                    <p className="questions-empty-state__text">
                        This message appears safe. No suspicious patterns detected that require verification questions.
                    </p>
                </div>
            </div>
        );
    }

    const questions = getQuestionsForFlags(result.flags);

    if (questions.length === 0) {
        return null;
    }

    return (
        <div className="card questions-panel">
            <div className="card__header">
                <span className="card__icon" role="img" aria-hidden="true">
                    ❓
                </span>
                <h2 className="card__title">Questions to Ask</h2>
            </div>

            <p className="questions-panel__intro">
                If you can still contact this person, ask these questions to verify their legitimacy:
            </p>

            <ul className="questions-list" role="list">
                {questions.map((question, index) => (
                    <li key={index} className="questions-list__item">
                        <span className="questions-list__number">{index + 1}</span>
                        <span className="questions-list__text">{question}</span>
                    </li>
                ))}
            </ul>

            <div className="questions-panel__warning">
                <span className="questions-panel__warning-icon">⚠️</span>
                <span className="questions-panel__warning-text">
                    Scammers often avoid answering these questions or provide vague responses. 
                    If they refuse to answer or pressure you further, it's likely a scam.
                </span>
            </div>
        </div>
    );
};
