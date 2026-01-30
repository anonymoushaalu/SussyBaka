// ===================================================
// SussyBaka - Scam Facts Database
// ===================================================

// General facts shown before scanning
export const GENERAL_FACTS = [
    "🔒 In 2025, cyber scams cost victims over $12.5 billion worldwide",
    "⚠️ 1 in 3 people have received a phishing message in the last month",
    "🎭 Scammers often impersonate banks, government agencies, and tech companies",
    "📱 90% of data breaches start with a phishing attack",
    "💸 The average victim loses $1,500 to online scams",
    "🕐 A new phishing site is created every 20 seconds",
    "👴 Seniors lose more than $3 billion annually to scams",
    "🔗 Never click links from unknown senders - type URLs manually",
    "🏦 Banks will NEVER ask for your password via text or email",
    "🎁 'You've won!' messages are almost always scams",
    "📞 Government agencies don't call demanding immediate payment",
    "🔐 Use two-factor authentication on all important accounts",
    "💳 Check your bank statements weekly for unauthorized charges",
    "🚨 Report scams to help protect others from falling victim",
    "🧠 Trust your instincts - if something feels wrong, it probably is",
];

// Scam-specific facts based on detected patterns
export const SCAM_SPECIFIC_FACTS: Record<string, string[]> = {
    'urgency': [
        "⏰ URGENCY SCAM: Scammers create fake deadlines to prevent you from thinking clearly",
        "🚫 Real companies give you time to make decisions - urgency is a red flag",
        "⚠️ 'Act now or lose everything' is a classic manipulation tactic",
        "🧘 Take a breath - legitimate offers don't expire in minutes",
        "📋 Always verify urgent requests through official channels before acting",
    ],
    'payment': [
        "💳 PAYMENT SCAM: Gift cards are for gifts, not payments - no legit company asks for them",
        "🏦 Wire transfers and crypto payments are nearly impossible to recover",
        "⚠️ Never pay upfront fees to 'claim' prizes or winnings",
        "🔴 If someone asks for unusual payment methods, it's a scam",
        "💵 Legitimate businesses accept credit cards with buyer protection",
    ],
    'personal-info': [
        "🔐 DATA THEFT: Your SSN, bank details, and passwords should NEVER be shared via message",
        "🎣 Phishers collect personal info to steal your identity",
        "⚠️ One stolen piece of info can unlock all your accounts",
        "🛡️ Banks and government agencies already have your info - they won't ask for it",
        "📱 Verification codes are ONLY for you - never share them with anyone",
    ],
    'suspicious-url': [
        "🔗 PHISHING LINK: Hover over links to see the real URL before clicking",
        "⚠️ Scammers use misspelled domains like 'amaz0n.com' or 'paypa1.com'",
        "🌐 Legitimate sites use HTTPS - but scam sites can too, so stay vigilant",
        "📧 Shortened links (bit.ly, tinyurl) can hide malicious destinations",
        "✋ When in doubt, go directly to the official website by typing it yourself",
    ],
    'impersonation': [
        "🎭 IMPERSONATION: Scammers pretend to be trusted companies or people",
        "📞 Always call the company directly using the number from their official website",
        "⚠️ Email addresses can be spoofed - don't trust the sender name alone",
        "👤 Your 'friend in trouble' might be a hacker who stole their account",
        "🏛️ Government agencies communicate by mail first, not text or calls",
    ],
    'unknown-sender': [
        "❓ UNKNOWN SENDER: Be extra cautious with messages from strangers",
        "🎁 Random messages about prizes you didn't enter for are always scams",
        "⚠️ Scammers buy phone number lists and message millions of people",
        "🚫 Don't respond to unknown senders - even 'STOP' confirms your number is active",
        "🔍 Research the sender before engaging with any requests",
    ],
    'prize': [
        "🎰 LOTTERY SCAM: You can't win a lottery you never entered",
        "💰 Real prizes don't require you to pay fees to claim them",
        "⚠️ 'Congratulations!' from unknown senders is almost always a scam",
        "🏆 Legitimate sweepstakes never ask for bank account info",
        "📧 Prize notifications via email or text are 99% fake",
    ],
    'threat': [
        "😰 THREAT SCAM: Scammers use fear to make you act without thinking",
        "⚠️ Real law enforcement doesn't demand payment over the phone",
        "🚔 You cannot be arrested for not buying gift cards - that's not how law works",
        "🔒 'Your account will be deleted' messages are usually fake",
        "💪 Don't let fear control you - verify threats through official channels",
    ],
};

// Get facts based on detected scam types
export const getScamFacts = (detectedPatterns: string[]): string[] => {
    const relevantFacts: string[] = [];
    
    detectedPatterns.forEach(pattern => {
        const facts = SCAM_SPECIFIC_FACTS[pattern];
        if (facts) {
            relevantFacts.push(...facts);
        }
    });
    
    // If no specific patterns, return general facts
    if (relevantFacts.length === 0) {
        return GENERAL_FACTS;
    }
    
    return relevantFacts;
};

// Cybercrime statistics for Documentation page
export const CYBERCRIME_STATS = [
    {
        type: "Phishing Attacks",
        count: "3.4 billion",
        description: "Fake emails sent daily trying to steal personal information",
        icon: "🎣",
    },
    {
        type: "Romance Scams",
        count: "$1.3 billion",
        description: "Lost by victims to fake online relationships in 2024",
        icon: "💔",
    },
    {
        type: "Tech Support Scams",
        count: "$924 million",
        description: "Stolen by fake tech support claiming your computer has viruses",
        icon: "💻",
    },
    {
        type: "Investment Fraud",
        count: "$4.6 billion",
        description: "Lost to fake cryptocurrency and investment schemes",
        icon: "📈",
    },
    {
        type: "Identity Theft",
        count: "1.4 million",
        description: "Cases reported in the US alone last year",
        icon: "👤",
    },
    {
        type: "Business Email Compromise",
        count: "$2.9 billion",
        description: "Stolen from companies through fake executive emails",
        icon: "📧",
    },
    {
        type: "Online Shopping Scams",
        count: "$392 million",
        description: "Lost to fake online stores and non-delivered products",
        icon: "🛒",
    },
    {
        type: "Government Impersonation",
        count: "$508 million",
        description: "Stolen by scammers pretending to be IRS, SSA, or other agencies",
        icon: "🏛️",
    },
];
