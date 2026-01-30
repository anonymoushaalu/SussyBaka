// ===================================================
// SussyBaka - Documentation Page
// Shows cybercrimes and user-specific scam info
// ===================================================

import React from 'react';
import { FactRotator } from '../components/FactRotator';
import { CYBERCRIME_STATS } from '../data/facts';
import { useAppContext } from '../context/AppContext';

export const DocumentationPage: React.FC = () => {
    const { analysisResult, hasScanned } = useAppContext();

    return (
        <div className="documentation-page">
            <FactRotator />

            <main className="documentation-content">
                {/* Header */}
                <section className="doc-hero">
                    <div className="doc-hero__icon">📚</div>
                    <h1 className="doc-hero__title">Cybercrime Documentation</h1>
                    <p className="doc-hero__subtitle">
                        {hasScanned && analysisResult && analysisResult.score > 0
                            ? "Understanding the scam you're facing"
                            : "Know your enemy - Understanding cyber threats"}
                    </p>
                </section>

                {/* User's Detected Scam Info (if scanned) */}
                {hasScanned && analysisResult && analysisResult.score > 0 && (
                    <section className="your-scan-section">
                        <div className="your-scan-header">
                            <span className="your-scan-icon">🎯</span>
                            <h2>Your Scan Results</h2>
                        </div>
                        
                        <div className="your-threat-summary">
                            <div className={`threat-level threat-level--${analysisResult.riskLevel}`}>
                                <span className="threat-level__score">{analysisResult.score}</span>
                                <span className="threat-level__label">Risk Score</span>
                            </div>
                            
                            <div className="threat-details">
                                <h3>Detected Threat Types:</h3>
                                <div className="threat-tags">
                                    {analysisResult.flags.map((flag) => (
                                        <div key={flag.id} className="threat-tag">
                                            <span className="threat-tag__icon">⚠️</span>
                                            <div className="threat-tag__content">
                                                <strong>{flag.label}</strong>
                                                <p>{flag.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* What to do section */}
                        <div className="action-steps">
                            <h3>🛡️ Immediate Actions You Should Take:</h3>
                            <ol className="action-list">
                                {analysisResult.nextSteps.map((step) => (
                                    <li key={step.id} className={`action-item action-item--${step.priority}`}>
                                        <span className="action-priority">
                                            {step.priority === 'high' ? '🔴' : step.priority === 'medium' ? '🟡' : '🟢'}
                                        </span>
                                        {step.action}
                                    </li>
                                ))}
                            </ol>
                        </div>

                        {/* Report Section */}
                        <div className="report-section">
                            <h3>📢 Report This Scam</h3>
                            <p>Reporting helps protect others from falling victim:</p>
                            <div className="report-links">
                                <a href="https://reportfraud.ftc.gov/" target="_blank" rel="noopener noreferrer" className="report-link">
                                    🇺🇸 FTC (USA)
                                </a>
                                <a href="https://www.ic3.gov/" target="_blank" rel="noopener noreferrer" className="report-link">
                                    🕵️ FBI IC3
                                </a>
                                <a href="https://www.actionfraud.police.uk/" target="_blank" rel="noopener noreferrer" className="report-link">
                                    🇬🇧 Action Fraud (UK)
                                </a>
                            </div>
                        </div>

                        <hr className="section-divider" />
                    </section>
                )}

                {/* Global Cybercrime Statistics */}
                <section className="cybercrime-section">
                    <div className="section-header">
                        <span className="section-icon">🌍</span>
                        <h2>Global Cybercrime Statistics</h2>
                        <p>Understanding the scale of online threats</p>
                    </div>

                    <div className="stats-grid">
                        {CYBERCRIME_STATS.map((stat, index) => (
                            <div key={index} className="stat-card">
                                <div className="stat-card__icon">{stat.icon}</div>
                                <div className="stat-card__content">
                                    <h3>{stat.type}</h3>
                                    <div className="stat-card__number">{stat.count}</div>
                                    <p>{stat.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Common Scam Types Explained */}
                <section className="scam-types-section">
                    <div className="section-header">
                        <span className="section-icon">📖</span>
                        <h2>Scam Encyclopedia</h2>
                        <p>Learn about different types of scams and how they work</p>
                    </div>

                    <div className="scam-encyclopedia">
                        <article className="scam-article">
                            <div className="scam-article__header">
                                <span className="scam-article__icon">🎣</span>
                                <h3>Phishing</h3>
                            </div>
                            <div className="scam-article__content">
                                <p>
                                    <strong>What it is:</strong> Fake messages pretending to be from 
                                    trusted companies to steal your login credentials.
                                </p>
                                <p>
                                    <strong>How to spot it:</strong> Check the sender's email address, 
                                    look for spelling errors, and never click suspicious links.
                                </p>
                                <div className="scam-example">
                                    <strong>Example:</strong> "Your Netflix account is suspended. 
                                    Click here to verify your payment: netflix-verify-secure.com"
                                </div>
                            </div>
                        </article>

                        <article className="scam-article">
                            <div className="scam-article__header">
                                <span className="scam-article__icon">💔</span>
                                <h3>Romance Scams</h3>
                            </div>
                            <div className="scam-article__content">
                                <p>
                                    <strong>What it is:</strong> Scammers build fake romantic 
                                    relationships to eventually ask for money.
                                </p>
                                <p>
                                    <strong>How to spot it:</strong> They refuse video calls, fall 
                                    in love quickly, and always have emergencies needing money.
                                </p>
                                <div className="scam-example">
                                    <strong>Example:</strong> "I'm stuck overseas and need $5,000 
                                    for medical bills. I promise I'll pay you back when we meet."
                                </div>
                            </div>
                        </article>

                        <article className="scam-article">
                            <div className="scam-article__header">
                                <span className="scam-article__icon">💻</span>
                                <h3>Tech Support Scams</h3>
                            </div>
                            <div className="scam-article__content">
                                <p>
                                    <strong>What it is:</strong> Fake technicians claiming your 
                                    computer has viruses and offering to "fix" it for a fee.
                                </p>
                                <p>
                                    <strong>How to spot it:</strong> Microsoft, Apple, and Google 
                                    will NEVER call you about computer problems.
                                </p>
                                <div className="scam-example">
                                    <strong>Example:</strong> "This is Microsoft Support. Your 
                                    computer is sending virus signals. Pay $299 for immediate removal."
                                </div>
                            </div>
                        </article>

                        <article className="scam-article">
                            <div className="scam-article__header">
                                <span className="scam-article__icon">🏛️</span>
                                <h3>Government Impersonation</h3>
                            </div>
                            <div className="scam-article__content">
                                <p>
                                    <strong>What it is:</strong> Scammers pretending to be from 
                                    IRS, SSA, or other agencies threatening arrest.
                                </p>
                                <p>
                                    <strong>How to spot it:</strong> Government agencies send 
                                    official letters first and never demand immediate payment.
                                </p>
                                <div className="scam-example">
                                    <strong>Example:</strong> "This is the IRS. You owe $3,000 in 
                                    back taxes. Pay via gift cards within 2 hours or be arrested."
                                </div>
                            </div>
                        </article>

                        <article className="scam-article">
                            <div className="scam-article__header">
                                <span className="scam-article__icon">📈</span>
                                <h3>Investment Fraud</h3>
                            </div>
                            <div className="scam-article__content">
                                <p>
                                    <strong>What it is:</strong> Promises of huge returns on 
                                    cryptocurrency, stocks, or other "investment opportunities."
                                </p>
                                <p>
                                    <strong>How to spot it:</strong> If it sounds too good to be 
                                    true, it is. No legitimate investment guarantees returns.
                                </p>
                                <div className="scam-example">
                                    <strong>Example:</strong> "Invest $500 in our crypto platform 
                                    and earn $5,000 per week GUARANTEED!"
                                </div>
                            </div>
                        </article>

                        <article className="scam-article">
                            <div className="scam-article__header">
                                <span className="scam-article__icon">🎁</span>
                                <h3>Lottery/Prize Scams</h3>
                            </div>
                            <div className="scam-article__content">
                                <p>
                                    <strong>What it is:</strong> Messages claiming you've won a 
                                    prize but need to pay fees to claim it.
                                </p>
                                <p>
                                    <strong>How to spot it:</strong> You can't win a lottery you 
                                    never entered. Real prizes never require upfront payment.
                                </p>
                                <div className="scam-example">
                                    <strong>Example:</strong> "Congratulations! You've won $500,000 
                                    in the International Lottery! Pay $100 processing fee to claim."
                                </div>
                            </div>
                        </article>
                    </div>
                </section>

                {/* Protection Tips */}
                <section className="protection-section">
                    <div className="section-header">
                        <span className="section-icon">🛡️</span>
                        <h2>How to Protect Yourself</h2>
                        <p>Simple rules to stay safe online</p>
                    </div>

                    <div className="protection-grid">
                        <div className="protection-tip">
                            <span className="protection-tip__number">1</span>
                            <h3>Never share passwords or PINs</h3>
                            <p>No legitimate company will ever ask for these via message</p>
                        </div>
                        <div className="protection-tip">
                            <span className="protection-tip__number">2</span>
                            <h3>Verify before you trust</h3>
                            <p>Call the company directly using their official number</p>
                        </div>
                        <div className="protection-tip">
                            <span className="protection-tip__number">3</span>
                            <h3>Don't rush decisions</h3>
                            <p>Urgency is a manipulation tactic - take your time</p>
                        </div>
                        <div className="protection-tip">
                            <span className="protection-tip__number">4</span>
                            <h3>Use unique passwords</h3>
                            <p>Different password for each account prevents chain breaches</p>
                        </div>
                        <div className="protection-tip">
                            <span className="protection-tip__number">5</span>
                            <h3>Enable 2FA everywhere</h3>
                            <p>Two-factor authentication adds an extra security layer</p>
                        </div>
                        <div className="protection-tip">
                            <span className="protection-tip__number">6</span>
                            <h3>When in doubt, check it out</h3>
                            <p>Use SussyBaka to scan any suspicious message!</p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};
