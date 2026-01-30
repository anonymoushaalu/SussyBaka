// ===================================================
// SussyBaka - About Page
// Explains what the app does in simple terms
// ===================================================

import { useNavigate } from 'react-router-dom';
import { FactRotator } from '../components/FactRotator';

export const AboutPage: React.FC = () => {
    const navigate = useNavigate();

    const handleGoToHome = () => {
        // Navigate to home and trigger paste indicator
        navigate('/', { state: { showPasteHint: true } });
    };

    return (
        <div className="about-page">
            <FactRotator />

            <main className="about-content">
                {/* Hero Section */}
                <section className="about-hero">
                    <div className="about-hero__icon">🕵️</div>
                    <h1 className="about-hero__title">What is SussyBaka?</h1>
                    <p className="about-hero__subtitle">
                        Your personal scam detective that keeps you safe online
                    </p>
                </section>

                {/* Simple Explanation */}
                <section className="about-section">
                    <div className="explanation-card">
                        <div className="explanation-card__icon">🤔</div>
                        <h2>How Does It Work?</h2>
                        <p>
                            Think of SussyBaka as your smart friend who's really good at 
                            spotting lies. When you receive a suspicious message, just paste 
                            it here, and we'll tell you if it's trying to trick you!
                        </p>
                    </div>
                </section>

                {/* Step by Step */}
                <section className="about-section">
                    <h2 className="section-title">Using SussyBaka is Easy!</h2>
                    <div className="steps-grid">
                        <div className="step-card">
                            <div className="step-card__number">1</div>
                            <div className="step-card__icon">📋</div>
                            <h3>Copy the Message</h3>
                            <p>Copy the suspicious text from WhatsApp, SMS, email, or any app</p>
                        </div>
                        <div className="step-card">
                            <div className="step-card__number">2</div>
                            <div className="step-card__icon">📝</div>
                            <h3>Paste It Here</h3>
                            <p>Go to HOME and paste the message in our scanner</p>
                        </div>
                        <div className="step-card">
                            <div className="step-card__number">3</div>
                            <div className="step-card__icon">🔍</div>
                            <h3>Click Analyze</h3>
                            <p>Our smart detective scans for scam patterns</p>
                        </div>
                        <div className="step-card">
                            <div className="step-card__number">4</div>
                            <div className="step-card__icon">✅</div>
                            <h3>Get Results</h3>
                            <p>See if it's safe or suspicious with clear explanations</p>
                        </div>
                    </div>
                </section>

                {/* What We Look For */}
                <section className="about-section">
                    <h2 className="section-title">What Tricks Do We Catch?</h2>
                    <div className="detection-grid">
                        <div className="detection-card detection-card--urgency">
                            <span className="detection-card__icon">⏰</span>
                            <h3>Fake Urgency</h3>
                            <p>"Act NOW or lose everything!" - Scammers rush you so you don't think</p>
                        </div>
                        <div className="detection-card detection-card--money">
                            <span className="detection-card__icon">💳</span>
                            <h3>Money Requests</h3>
                            <p>Gift cards, wire transfers, crypto - untraceable payment demands</p>
                        </div>
                        <div className="detection-card detection-card--personal">
                            <span className="detection-card__icon">🔐</span>
                            <h3>Info Stealing</h3>
                            <p>Asking for passwords, SSN, bank details, or verification codes</p>
                        </div>
                        <div className="detection-card detection-card--links">
                            <span className="detection-card__icon">🔗</span>
                            <h3>Fake Links</h3>
                            <p>Misspelled websites like "amaz0n.com" or "paypa1.com"</p>
                        </div>
                        <div className="detection-card detection-card--impersonation">
                            <span className="detection-card__icon">🎭</span>
                            <h3>Impersonators</h3>
                            <p>Pretending to be your bank, the IRS, or a famous company</p>
                        </div>
                        <div className="detection-card detection-card--prizes">
                            <span className="detection-card__icon">🎁</span>
                            <h3>Fake Prizes</h3>
                            <p>"You've won $1 million!" - You can't win what you didn't enter</p>
                        </div>
                    </div>
                </section>

                {/* Privacy Note */}
                <section className="about-section">
                    <div className="privacy-card">
                        <div className="privacy-card__icon">🔒</div>
                        <h2>Your Privacy is Sacred</h2>
                        <ul>
                            <li>✅ Everything happens on YOUR device</li>
                            <li>✅ We NEVER send your messages to any server</li>
                            <li>✅ No data is collected or stored by us</li>
                            <li>✅ Your history is only in YOUR browser</li>
                            <li>✅ 100% private and secure</li>
                        </ul>
                    </div>
                </section>

                {/* Tech Explanation (Simple) */}
                <section className="about-section">
                    <h2 className="section-title">The Smart Stuff (Simplified)</h2>
                    <div className="tech-explanation">
                        <div className="tech-step">
                            <div className="tech-step__line"></div>
                            <div className="tech-step__dot">1</div>
                            <div className="tech-step__content">
                                <h3>Pattern Matching</h3>
                                <p>
                                    We have a big list of phrases that scammers commonly use. 
                                    When you paste a message, we check if any of these phrases 
                                    appear in it.
                                </p>
                            </div>
                        </div>
                        <div className="tech-step">
                            <div className="tech-step__line"></div>
                            <div className="tech-step__dot">2</div>
                            <div className="tech-step__content">
                                <h3>Risk Scoring</h3>
                                <p>
                                    Each suspicious phrase adds points to a risk score. 
                                    More dangerous phrases = more points. Higher score = more suspicious.
                                </p>
                            </div>
                        </div>
                        <div className="tech-step">
                            <div className="tech-step__line"></div>
                            <div className="tech-step__dot">3</div>
                            <div className="tech-step__content">
                                <h3>Clear Results</h3>
                                <p>
                                    We show you exactly which red flags we found, explain 
                                    why they're concerning, and tell you what to do next.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Call to Action */}
                <section className="about-cta">
                    <h2>Ready to Check a Message?</h2>
                    <p>Head to the HOME page and paste any suspicious text!</p>
                    <button onClick={handleGoToHome} className="cta-button">
                        📋 Copy Message & Scan Now
                    </button>
                </section>
            </main>
        </div>
    );
};
