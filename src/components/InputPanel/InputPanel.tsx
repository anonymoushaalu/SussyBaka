// ===================================================
// SussyBaka - Input Panel Component
// Handles text, audio, and image input
// ===================================================

import React, { useState, useRef, useCallback } from 'react';
import type { InputType } from '../../types';
import { AppSourceSelector } from '../AppSourceSelector';

// App source display names
const APP_SOURCE_NAMES: Record<string, string> = {
    whatsapp: 'WhatsApp',
    messages: 'Messages/SMS',
    facebook: 'Facebook Messenger',
    instagram: 'Instagram DM',
    twitter: 'X/Twitter DM',
    telegram: 'Telegram',
    email: 'Email',
    other: 'Other App',
};

interface InputPanelProps {
    onAnalyze: (text: string, inputType: InputType, appSource: string) => void;
    isAnalyzing: boolean;
}

type TabType = 'text' | 'audio' | 'image';

export const InputPanel: React.FC<InputPanelProps> = ({ onAnalyze, isAnalyzing }) => {
    const [activeTab, setActiveTab] = useState<TabType>('text');
    const [textInput, setTextInput] = useState('');
    const [fileName, setFileName] = useState<string | null>(null);
    const [extractedText, setExtractedText] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isDragOver, setIsDragOver] = useState(false);
    const [appSource, setAppSource] = useState<string>('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const characterCount = textInput.length;
    const maxCharacters = 5000;

    const handleTabChange = (tab: TabType) => {
        setActiveTab(tab);
        setFileName(null);
        setExtractedText(null);
    };

    const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const newValue = e.target.value;
        if (newValue.length <= maxCharacters) {
            setTextInput(newValue);
        }
    };

    const handleAnalyze = () => {
        if (activeTab === 'text' && textInput.trim()) {
            onAnalyze(textInput, 'text', appSource);
        } else if (extractedText) {
            onAnalyze(extractedText, activeTab === 'audio' ? 'audio' : 'image', appSource);
        }
    };

    const handleFileDrop = useCallback(
        async (e: React.DragEvent<HTMLDivElement>) => {
            e.preventDefault();
            setIsDragOver(false);
            const file = e.dataTransfer.files[0];
            if (file) {
                await processFile(file);
            }
        },
        [activeTab]
    );

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            await processFile(file);
        }
    };

    const processFile = async (file: File) => {
        setFileName(file.name);
        setIsProcessing(true);
        setExtractedText(null);

        try {
            if (activeTab === 'audio') {
                // For MVP, simulate transcription
                await new Promise((resolve) => setTimeout(resolve, 1500));
                setExtractedText(
                    '[Audio transcription simulated for MVP]\n\n' +
                    'Tip: In production, this would use Web Speech API or a transcription service to convert audio to text for analysis.'
                );
            } else if (activeTab === 'image') {
                // For MVP, we'll use a simulated OCR
                // In production, use Tesseract.js
                await new Promise((resolve) => setTimeout(resolve, 1500));
                setExtractedText(
                    '[OCR extraction simulated for MVP]\n\n' +
                    'Tip: In production, this would use Tesseract.js to extract text from images for analysis.'
                );
            }
        } catch (error) {
            console.error('Error processing file:', error);
            setExtractedText('Error processing file. Please try again.');
        } finally {
            setIsProcessing(false);
        }
    };

    const getAcceptedTypes = () => {
        if (activeTab === 'audio') return 'audio/*';
        if (activeTab === 'image') return 'image/*';
        return '';
    };

    const canAnalyze =
        !isAnalyzing &&
        !isProcessing &&
        appSource !== '' &&
        ((activeTab === 'text' && textInput.trim().length > 0) ||
            (activeTab !== 'text' && extractedText));

    return (
        <div className="card input-panel">
            <div className="card__header">
                <span className="card__icon" role="img" aria-hidden="true">
                    🔍
                </span>
                <h2 className="card__title">Sus Detector</h2>
            </div>

            {/* App Source Selector */}
            <AppSourceSelector 
                selectedSource={appSource} 
                onSourceChange={setAppSource} 
            />

            {/* Tab Selector */}
            <div className="input-tabs" role="tablist" aria-label="Input type">
                <button
                    role="tab"
                    aria-selected={activeTab === 'text'}
                    className={`input-tab ${activeTab === 'text' ? 'input-tab--active' : ''}`}
                    onClick={() => handleTabChange('text')}
                >
                    <span className="input-tab__icon">📄</span>
                    Text
                </button>
                <button
                    role="tab"
                    aria-selected={activeTab === 'audio'}
                    className={`input-tab ${activeTab === 'audio' ? 'input-tab--active' : ''}`}
                    onClick={() => handleTabChange('audio')}
                >
                    <span className="input-tab__icon">🎤</span>
                    Audio
                </button>
                <button
                    role="tab"
                    aria-selected={activeTab === 'image'}
                    className={`input-tab ${activeTab === 'image' ? 'input-tab--active' : ''}`}
                    onClick={() => handleTabChange('image')}
                >
                    <span className="input-tab__icon">🖼️</span>
                    Screenshot
                </button>
            </div>

            {/* Content Area */}
            <div role="tabpanel" aria-label={`${activeTab} input`}>
                {activeTab === 'text' ? (
                    <div className="text-input-wrapper">
                        {/* Selected app indicator */}
                        {appSource && (
                            <div className="selected-app-indicator">
                                <span className="selected-app-indicator__label">
                                    📨 Message received from: <strong>{APP_SOURCE_NAMES[appSource] || appSource}</strong>
                                </span>
                            </div>
                        )}
                        <textarea
                            className={`text-input ${appSource ? `text-input--${appSource}` : ''}`}
                            placeholder={appSource 
                                ? `Paste the ${APP_SOURCE_NAMES[appSource] || 'suspicious'} message here...` 
                                : "First select where you received the message, then paste it here..."
                            }
                            value={textInput}
                            onChange={handleTextChange}
                            disabled={isAnalyzing}
                            aria-label="Text to analyze"
                        />
                        <div className="text-input-footer">
                            <span className={`character-count ${characterCount > maxCharacters * 0.9 ? 'character-count--warning' : ''}`}>
                                {characterCount} / {maxCharacters}
                            </span>
                            {textInput && (
                                <button
                                    className="clear-button"
                                    onClick={() => setTextInput('')}
                                    aria-label="Clear text"
                                    type="button"
                                >
                                    Clear
                                </button>
                            )}
                        </div>
                    </div>
                ) : (
                    <div
                        className={`upload-zone ${isDragOver ? 'upload-zone--drag-over' : ''}`}
                        onDragOver={(e) => {
                            e.preventDefault();
                            setIsDragOver(true);
                        }}
                        onDragLeave={() => setIsDragOver(false)}
                        onDrop={handleFileDrop}
                        onClick={() => fileInputRef.current?.click()}
                        role="button"
                        tabIndex={0}
                        aria-label={`Upload ${activeTab} file`}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                fileInputRef.current?.click();
                            }
                        }}
                    >
                        <input
                            ref={fileInputRef}
                            type="file"
                            className="upload-zone__input"
                            accept={getAcceptedTypes()}
                            onChange={handleFileSelect}
                            aria-hidden="true"
                        />

                        {isProcessing ? (
                            <>
                                <div className="analyze-btn__spinner"></div>
                                <p className="upload-zone__text">Processing {activeTab}...</p>
                            </>
                        ) : fileName ? (
                            <>
                                <span className="upload-zone__icon">✅</span>
                                <p className="upload-zone__text">
                                    <strong>{fileName}</strong>
                                    <br />
                                    {extractedText ? 'Ready to analyze' : 'Processing...'}
                                </p>
                            </>
                        ) : (
                            <>
                                <span className="upload-zone__icon">
                                    {activeTab === 'audio' ? '🎤' : '🖼️'}
                                </span>
                                <p className="upload-zone__text">
                                    <strong>Click to upload</strong> or drag and drop
                                    <br />
                                    {activeTab === 'audio'
                                        ? 'MP3, WAV, M4A, WebM'
                                        : 'PNG, JPG, GIF, WebP'}
                                </p>
                            </>
                        )}
                    </div>
                )}
            </div>

            {/* Extracted Text Preview */}
            {extractedText && activeTab !== 'text' && (
                <div className="extracted-preview">
                    <p style={{ fontSize: '12px', color: 'var(--color-secondary)', marginBottom: '8px' }}>
                        Extracted content:
                    </p>
                    <textarea
                        className="text-input"
                        value={extractedText}
                        onChange={(e) => setExtractedText(e.target.value)}
                        style={{ minHeight: '100px' }}
                        aria-label="Extracted text"
                    />
                </div>
            )}

            {/* Analyze Button */}
            <button
                className={`analyze-btn ${isAnalyzing ? 'analyze-btn--loading' : ''}`}
                onClick={handleAnalyze}
                disabled={!canAnalyze}
                aria-busy={isAnalyzing}
            >
                {isAnalyzing ? (
                    <>
                        <span className="analyze-btn__spinner" aria-hidden="true"></span>
                        Analyzing...
                    </>
                ) : (
                    <>
                        🔍 Analyze for Scams
                    </>
                )}
            </button>
        </div>
    );
};
