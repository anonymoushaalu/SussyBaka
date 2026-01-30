// ===================================================
// SussyBaka - Main App Component
// ===================================================

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { SussyHeader } from './components/SussyHeader';
import { PageTransition } from './components/PageTransition';
import { HomePage, AboutPage, DocumentationPage } from './pages';
import { useTheme } from './hooks/useTheme';

const AppContent: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="app-container">
            <SussyHeader theme={theme} onThemeToggle={toggleTheme} />
            <PageTransition />
            
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/documentation" element={<DocumentationPage />} />
            </Routes>
        </div>
    );
};

const App: React.FC = () => {
    return (
        <Router>
            <AppProvider>
                <AppContent />
            </AppProvider>
        </Router>
    );
};

export default App;
