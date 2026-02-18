import { useState } from 'react';
import { Sparkles, Wand2, Lightbulb, ArrowRight, Loader, Target, Shield, Zap, Users, CheckCircle, X } from 'lucide-react';
import { enhancePrompt } from '../services/aiService';
import './AIPromptEnhancer.css';

const SUGGESTION_CATEGORIES = [
    {
        id: 'optimization',
        label: 'Optimization',
        icon: <Zap size={14} />,
        color: 'blue',
        suggestions: [
            'Schedule difficult subjects in morning slots',
            'Avoid consecutive heavy subjects',
            'Balance theory and lab subjects throughout the week',
            'Optimize classroom utilization across sections',
            'Maintain consistent daily lecture load'
        ]
    },
    {
        id: 'conflict',
        label: 'Conflict Prevention',
        icon: <Shield size={14} />,
        color: 'red',
        suggestions: [
            'Avoid teacher double booking across sections',
            'Prevent room conflicts for simultaneous classes',
            'Ensure no back-to-back lab sessions for same teacher',
            'Avoid scheduling same subject on consecutive days'
        ]
    },
    {
        id: 'productivity',
        label: 'Productivity',
        icon: <Target size={14} />,
        color: 'green',
        suggestions: [
            'Reduce idle gaps between lectures',
            'Group related subjects on same day',
            'Schedule labs in afternoon slots',
            'Add short breaks between intensive sessions',
            'Keep Friday schedule lighter for student wellbeing'
        ]
    },
    {
        id: 'faculty',
        label: 'Faculty Efficiency',
        icon: <Users size={14} />,
        color: 'purple',
        suggestions: [
            'Assign experienced faculty to core subjects',
            'Limit each teacher to max 4 lectures per day',
            'Cluster teacher sessions to minimize travel',
            'Assign lab supervisors based on specialization'
        ]
    }
];

function AIPromptEnhancer({ config, institutionData, onEnhance, onSkip }) {
    const [requirements, setRequirements] = useState({
        preferredTeachers: [],
        preferredTimeSlots: [],
        avoidSlots: [],
        labRequiredSubjects: [],
        prioritySubjects: [],
        customNotes: ''
    });
    const [selectedSuggestions, setSelectedSuggestions] = useState([]);
    const [activeCategory, setActiveCategory] = useState('optimization');
    const [isEnhancing, setIsEnhancing] = useState(false);
    const [enhancedData, setEnhancedData] = useState(null);

    const handleSuggestionToggle = (suggestion) => {
        if (selectedSuggestions.includes(suggestion)) {
            setSelectedSuggestions(selectedSuggestions.filter(s => s !== suggestion));
        } else {
            setSelectedSuggestions([...selectedSuggestions, suggestion]);
            // Auto-append to notes
            const separator = requirements.customNotes ? '. ' : '';
            setRequirements(prev => ({
                ...prev,
                customNotes: prev.customNotes + separator + suggestion
            }));
        }
    };

    const removeSuggestion = (suggestion) => {
        setSelectedSuggestions(selectedSuggestions.filter(s => s !== suggestion));
        setRequirements(prev => ({
            ...prev,
            customNotes: prev.customNotes.replace(suggestion, '').replace(/\.\s*\./g, '.').replace(/^\.\s*/, '').trim()
        }));
    };

    const handleEnhance = async () => {
        setIsEnhancing(true);
        const input = {
            ...config,
            description: requirements.customNotes,
            requirements
        };
        try {
            const enhanced = await enhancePrompt(input, institutionData);
            setEnhancedData(enhanced);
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

    const activeCategory_ = SUGGESTION_CATEGORIES.find(c => c.id === activeCategory);

    return (
        <div className="ai-enhancer-page">
            <div className="ai-enhancer-wrapper">
                {/* Header */}
                <div className="enhancer-header">
                    <div className="enhancer-header-icon">
                        <Sparkles size={28} />
                    </div>
                    <h1>AI-Powered Timetable Enhancement</h1>
                    <p className="enhancer-header-sub">
                        Describe your requirements and let AI optimize your timetable configuration
                    </p>
                </div>

                {!enhancedData ? (
                    <div className="enhancer-body">
                        {/* Current Config Card */}
                        <div className="config-card">
                            <div className="config-card-title">Current Configuration</div>
                            <div className="config-summary">
                                <div className="config-item">
                                    <span className="config-label">Department</span>
                                    <span className="config-value">{config.department}</span>
                                </div>
                                <div className="config-item">
                                    <span className="config-label">Semester</span>
                                    <span className="config-value">Semester {config.semester}</span>
                                </div>
                                <div className="config-item">
                                    <span className="config-label">Sections</span>
                                    <span className="config-value">{config.sections?.join(', ')}</span>
                                </div>
                            </div>
                        </div>

                        {/* AI Suggestions */}
                        <div className="suggestions-panel">
                            <div className="suggestions-panel-header">
                                <Lightbulb size={18} />
                                <span>AI Suggestions</span>
                                <span className="suggestions-hint">Click to add to requirements</span>
                            </div>

                            {/* Category Tabs */}
                            <div className="suggestion-categories">
                                {SUGGESTION_CATEGORIES.map(cat => (
                                    <button
                                        key={cat.id}
                                        className={`category-tab category-tab--${cat.color} ${activeCategory === cat.id ? 'active' : ''}`}
                                        onClick={() => setActiveCategory(cat.id)}
                                    >
                                        {cat.icon}
                                        {cat.label}
                                    </button>
                                ))}
                            </div>

                            {/* Suggestion Chips */}
                            <div className="suggestion-chips">
                                {activeCategory_?.suggestions.map((suggestion) => (
                                    <button
                                        key={suggestion}
                                        className={`suggestion-chip ${selectedSuggestions.includes(suggestion) ? 'selected' : ''}`}
                                        onClick={() => handleSuggestionToggle(suggestion)}
                                    >
                                        {selectedSuggestions.includes(suggestion) && <CheckCircle size={13} />}
                                        {suggestion}
                                    </button>
                                ))}
                            </div>

                            {/* Selected Suggestions */}
                            {selectedSuggestions.length > 0 && (
                                <div className="selected-suggestions">
                                    <div className="selected-label">Selected ({selectedSuggestions.length}):</div>
                                    <div className="selected-chips">
                                        {selectedSuggestions.map(s => (
                                            <div key={s} className="selected-chip">
                                                <span>{s}</span>
                                                <button onClick={() => removeSuggestion(s)} className="selected-chip-remove">
                                                    <X size={12} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Requirements Textarea */}
                        <div className="requirements-section">
                            <label className="req-label">
                                <Wand2 size={16} />
                                Describe Your Requirements
                                <span className="req-optional">Optional</span>
                            </label>
                            <textarea
                                className="req-textarea"
                                placeholder="Example: We need more lab sessions for programming subjects, prefer morning slots for theory classes, and want to include industry expert sessions on Fridays..."
                                value={requirements.customNotes}
                                onChange={(e) => setRequirements(prev => ({ ...prev, customNotes: e.target.value }))}
                            />
                        </div>

                        {/* Actions */}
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
                                        <Loader size={18} className="spinning" />
                                        Enhancing with AI...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles size={18} />
                                        Enhance with AI
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="enhanced-results animate-fade-in">
                        <div className="results-success-banner">
                            <CheckCircle size={22} />
                            <span>AI Enhancement Complete!</span>
                        </div>

                        <div className="results-grid">
                            {/* Suggested Subjects */}
                            <div className="result-card">
                                <h3>📚 Suggested Subjects</h3>
                                <div className="result-list">
                                    {enhancedData.enhanced.suggestedSubjects.slice(0, 6).map((subject, index) => (
                                        <div key={index} className="result-list-item">
                                            <span className="result-number">{index + 1}</span>
                                            <span>{subject}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Suggested Teachers */}
                            <div className="result-card">
                                <h3>👨‍🏫 Suggested Faculty</h3>
                                <div className="result-list">
                                    {enhancedData.enhanced.suggestedTeachers.slice(0, 4).map((teacher, index) => (
                                        <div key={index} className="result-list-item result-teacher">
                                            <div className="teacher-avatar">{teacher.name?.charAt(0)}</div>
                                            <div>
                                                <div className="teacher-name">{teacher.name}</div>
                                                <div className="teacher-detail">{teacher.specialization} • {teacher.experience}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Optimized Schedule */}
                            <div className="result-card">
                                <h3>⏰ Optimized Schedule</h3>
                                <div className="result-schedule">
                                    <div className="schedule-row">
                                        <span>Start Time</span>
                                        <span>{enhancedData.enhanced.optimizedSchedule.recommendedStartTime}</span>
                                    </div>
                                    <div className="schedule-row">
                                        <span>End Time</span>
                                        <span>{enhancedData.enhanced.optimizedSchedule.recommendedEndTime}</span>
                                    </div>
                                    <div className="schedule-row">
                                        <span>Slot Duration</span>
                                        <span>{enhancedData.enhanced.optimizedSchedule.recommendedSlotDuration} mins</span>
                                    </div>
                                    <div className="schedule-row">
                                        <span>Lab Sessions</span>
                                        <span>{enhancedData.enhanced.optimizedSchedule.labSessionRecommendation}</span>
                                    </div>
                                </div>
                            </div>

                            {/* AI Recommendations */}
                            <div className="result-card">
                                <h3>💡 AI Recommendations</h3>
                                <div className="result-recs">
                                    {enhancedData.enhanced.aiRecommendations.map((rec, index) => (
                                        <div key={index} className={`rec-item rec-item--${rec.type}`}>
                                            <div className="rec-item-header">
                                                <span className="rec-title">{rec.title}</span>
                                                <span className={`rec-priority rec-priority--${rec.priority}`}>{rec.priority}</span>
                                            </div>
                                            <p className="rec-message">{rec.message}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="results-actions">
                            <button onClick={() => setEnhancedData(null)} className="btn btn-outline">
                                <ArrowRight size={16} style={{ transform: 'rotate(180deg)' }} />
                                Try Again
                            </button>
                            <button onClick={handleApplyEnhancements} className="btn btn-primary">
                                <Sparkles size={18} />
                                Apply AI Enhancements
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AIPromptEnhancer;
