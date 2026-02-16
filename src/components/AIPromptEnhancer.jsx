import { useState } from 'react';
import { Sparkles, Wand2, Lightbulb, ArrowRight, Loader } from 'lucide-react';
import { enhancePrompt } from '../services/aiService';
import './AIPromptEnhancer.css';

function AIPromptEnhancer({ config, institutionData, onEnhance, onSkip }) {
    const [description, setDescription] = useState('');
    const [isEnhancing, setIsEnhancing] = useState(false);
    const [enhancedData, setEnhancedData] = useState(null);
    const [showSuggestions, setShowSuggestions] = useState(true);

    const suggestions = [
        'Include lab sessions for practical subjects',
        'Add project work slots for final year',
        'Consider industry expert sessions',
        'Balance theory and practical classes',
        'Include seminar and workshop slots'
    ];

    const handleEnhance = async () => {
        setIsEnhancing(true);

        const input = {
            ...config,
            description
        };

        try {
            // Pass institutionData to AI service
            const enhanced = await enhancePrompt(input, institutionData);
            setEnhancedData(enhanced);
            setShowSuggestions(false);
        } catch (error) {
            console.error('AI Enhancement failed:', error);
        } finally {
            setIsEnhancing(false);
        }
    };

    const handleApplyEnhancements = () => {
        if (enhancedData) {
            onEnhance(enhancedData.enhanced);
        }
    };

    return (
        <div className="ai-prompt-enhancer">
            <div className="enhancer-header">
                <div className="header-icon">
                    <Sparkles size={32} />
                </div>
                <h2>AI-Powered Timetable Enhancement</h2>
                <p className="header-subtitle">
                    Describe your requirements and let AI optimize your timetable configuration
                </p>
            </div>

            {!enhancedData ? (
                <div className="enhancer-input-section">
                    <div className="current-config">
                        <h3>Current Configuration</h3>
                        <div className="config-summary">
                            <div className="config-item">
                                <span className="config-label">Department:</span>
                                <span className="config-value">{config.department}</span>
                            </div>
                            <div className="config-item">
                                <span className="config-label">Semester:</span>
                                <span className="config-value">Semester {config.semester}</span>
                            </div>
                            <div className="config-item">
                                <span className="config-label">Sections:</span>
                                <span className="config-value">{config.sections.join(', ')}</span>
                            </div>
                        </div>
                    </div>

                    <div className="prompt-input-area">
                        <label className="input-label">
                            <Wand2 size={18} />
                            Describe Your Requirements (Optional)
                        </label>
                        <textarea
                            className="ai-textarea"
                            placeholder="Example: We need more lab sessions for programming subjects, prefer morning slots for theory classes, and want to include industry expert sessions on Fridays..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={6}
                        />
                    </div>

                    {showSuggestions && (
                        <div className="suggestions-box">
                            <div className="suggestions-header">
                                <Lightbulb size={18} />
                                <span>AI Suggestions</span>
                            </div>
                            <div className="suggestions-list">
                                {suggestions.map((suggestion, index) => (
                                    <button
                                        key={index}
                                        className="suggestion-chip"
                                        onClick={() => setDescription(description + (description ? '. ' : '') + suggestion)}
                                    >
                                        {suggestion}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="enhancer-actions">
                        <button onClick={onSkip} className="btn btn-ghost">
                            Skip AI Enhancement
                        </button>
                        <button
                            onClick={handleEnhance}
                            className="btn btn-primary"
                            disabled={isEnhancing}
                        >
                            {isEnhancing ? (
                                <>
                                    <Loader size={20} className="spinning" />
                                    Enhancing with AI...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={20} />
                                    Enhance with AI
                                </>
                            )}
                        </button>
                    </div>
                </div>
            ) : (
                <div className="enhanced-results">
                    <div className="results-header">
                        <div className="success-badge">
                            <Sparkles size={20} />
                            <span>AI Enhancement Complete!</span>
                        </div>
                    </div>

                    <div className="results-grid">
                        {/* Suggested Subjects */}
                        <div className="result-card">
                            <h3>📚 Suggested Subjects</h3>
                            <div className="subject-list">
                                {enhancedData.enhanced.suggestedSubjects.slice(0, 6).map((subject, index) => (
                                    <div key={index} className="subject-item">
                                        <span className="subject-number">{index + 1}</span>
                                        <span className="subject-name">{subject}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Suggested Teachers */}
                        <div className="result-card">
                            <h3>👨‍🏫 Suggested Faculty</h3>
                            <div className="teacher-list">
                                {enhancedData.enhanced.suggestedTeachers.slice(0, 4).map((teacher, index) => (
                                    <div key={index} className="teacher-item">
                                        <div className="teacher-name">{teacher.name}</div>
                                        <div className="teacher-details">
                                            {teacher.specialization} • {teacher.experience}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Optimized Schedule */}
                        <div className="result-card">
                            <h3>⏰ Optimized Schedule</h3>
                            <div className="schedule-recommendations">
                                <div className="recommendation-item">
                                    <span className="rec-label">Start Time:</span>
                                    <span className="rec-value">{enhancedData.enhanced.optimizedSchedule.recommendedStartTime}</span>
                                </div>
                                <div className="recommendation-item">
                                    <span className="rec-label">End Time:</span>
                                    <span className="rec-value">{enhancedData.enhanced.optimizedSchedule.recommendedEndTime}</span>
                                </div>
                                <div className="recommendation-item">
                                    <span className="rec-label">Slot Duration:</span>
                                    <span className="rec-value">{enhancedData.enhanced.optimizedSchedule.recommendedSlotDuration} mins</span>
                                </div>
                                <div className="recommendation-item">
                                    <span className="rec-label">Lab Sessions:</span>
                                    <span className="rec-value">{enhancedData.enhanced.optimizedSchedule.labSessionRecommendation}</span>
                                </div>
                            </div>
                        </div>

                        {/* AI Recommendations */}
                        <div className="result-card">
                            <h3>💡 AI Recommendations</h3>
                            <div className="recommendations-list">
                                {enhancedData.enhanced.aiRecommendations.map((rec, index) => (
                                    <div key={index} className={`recommendation-badge ${rec.type}`}>
                                        <div className="rec-header">
                                            <span className="rec-title">{rec.title}</span>
                                            <span className={`rec-priority ${rec.priority}`}>{rec.priority}</span>
                                        </div>
                                        <p className="rec-message">{rec.message}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="results-actions">
                        <button onClick={() => setEnhancedData(null)} className="btn btn-outline">
                            <ArrowRight size={18} style={{ transform: 'rotate(180deg)' }} />
                            Try Again
                        </button>
                        <button onClick={handleApplyEnhancements} className="btn btn-primary">
                            <Sparkles size={20} />
                            Apply AI Enhancements
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AIPromptEnhancer;
