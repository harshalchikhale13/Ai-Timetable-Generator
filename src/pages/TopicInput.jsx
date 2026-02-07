import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';
import './TopicInput.css';

function TopicInput({ contentType, onSubmit, onBack }) {
    const [topic, setTopic] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (topic.trim()) {
            setIsGenerating(true);
            // Simulate generation delay
            setTimeout(() => {
                onSubmit(topic);
                setIsGenerating(false);
            }, 1500);
        }
    };

    const suggestions = {
        infographic: [
            'Climate Change Statistics 2026',
            'Social Media Marketing Trends',
            'Healthy Eating Guide',
            'Remote Work Benefits'
        ],
        presentation: [
            'Quarterly Business Review',
            'Product Launch Strategy',
            'Team Performance Metrics',
            'Annual Sales Report'
        ],
        social: [
            'Motivational Monday Quote',
            'Product Feature Highlight',
            'Behind the Scenes',
            'Customer Success Story'
        ],
        report: [
            'Market Analysis Report',
            'Customer Satisfaction Survey',
            'Financial Performance Review',
            'Competitive Analysis'
        ],
        diagram: [
            'Software Architecture',
            'Business Process Flow',
            'Organization Structure',
            'Project Timeline'
        ],
        resume: [
            'Software Engineer Resume',
            'Marketing Manager CV',
            'Designer Portfolio',
            'Sales Professional Resume'
        ],
        poster: [
            'Music Festival Poster',
            'Product Launch Event',
            'Charity Fundraiser',
            'Workshop Advertisement'
        ],
        other: [
            'Custom Design',
            'Brand Identity',
            'Marketing Material',
            'Educational Content'
        ]
    };

    const currentSuggestions = suggestions[contentType?.id] || suggestions.other;

    return (
        <div className="topic-input-page">
            <button onClick={onBack} className="back-button">
                <ArrowLeft size={20} />
                Back
            </button>

            <div className="container">
                <div className="topic-content">
                    <div className="topic-header animate-fade-in">
                        <div className="content-type-badge">
                            {contentType?.icon}
                            <span>{contentType?.name}</span>
                        </div>
                        <h1>What would you like to create?</h1>
                        <p>Enter a topic or prompt to generate your {contentType?.name.toLowerCase()}</p>
                    </div>

                    <form onSubmit={handleSubmit} className="topic-form animate-scale-in">
                        <div className="form-group">
                            <label htmlFor="topic" className="label">
                                Topic or Prompt
                            </label>
                            <textarea
                                id="topic"
                                className="input textarea"
                                placeholder={`e.g., "${currentSuggestions[0]}"`}
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                rows={4}
                                autoFocus
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-lg"
                            disabled={!topic.trim() || isGenerating}
                            style={{ width: '100%' }}
                        >
                            {isGenerating ? (
                                <>
                                    <Sparkles size={20} className="spinning" />
                                    Generating...
                                </>
                            ) : (
                                <>
                                    Generate Design
                                    <ArrowRight size={20} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="suggestions animate-slide-in-left">
                        <h3>Need inspiration? Try these:</h3>
                        <div className="suggestions-grid">
                            {currentSuggestions.map((suggestion, index) => (
                                <button
                                    key={index}
                                    className="suggestion-chip"
                                    onClick={() => setTopic(suggestion)}
                                    type="button"
                                >
                                    {suggestion}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TopicInput;
