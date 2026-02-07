import { ArrowLeft, FileText, Presentation, Share2, FileBarChart, Network, FileUser, Image, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import './ContentTypeSelector.css';

function ContentTypeSelector({ onSelect, onBack }) {
    const [selectedType, setSelectedType] = useState(null);

    const contentTypes = [
        {
            id: 'infographic',
            name: 'Infographic',
            description: 'Visual data representation with charts and graphics',
            icon: <FileBarChart size={32} />,
            color: '#0ea5e9'
        },
        {
            id: 'presentation',
            name: 'Presentation',
            description: 'Slide-based content for meetings and pitches',
            icon: <Presentation size={32} />,
            color: '#8b5cf6'
        },
        {
            id: 'social',
            name: 'Social Media Post',
            description: 'Eye-catching posts for social platforms',
            icon: <Share2 size={32} />,
            color: '#ec4899'
        },
        {
            id: 'report',
            name: 'Report',
            description: 'Professional documents with data and insights',
            icon: <FileText size={32} />,
            color: '#10b981'
        },
        {
            id: 'diagram',
            name: 'Diagram',
            description: 'Flowcharts, mind maps, and visual structures',
            icon: <Network size={32} />,
            color: '#f59e0b'
        },
        {
            id: 'resume',
            name: 'Resume',
            description: 'Professional CV and portfolio layouts',
            icon: <FileUser size={32} />,
            color: '#6366f1'
        },
        {
            id: 'poster',
            name: 'Poster',
            description: 'Large format designs for events and promotions',
            icon: <Image size={32} />,
            color: '#ef4444'
        },
        {
            id: 'other',
            name: 'Custom',
            description: 'Start with a blank canvas',
            icon: <FileText size={32} />,
            color: '#64748b'
        }
    ];

    const handleSelect = (type) => {
        setSelectedType(type);
        setTimeout(() => onSelect(type), 300);
    };

    return (
        <div className="content-type-selector">
            <button onClick={onBack} className="back-button">
                <ArrowLeft size={20} />
                Back
            </button>

            <div className="container">
                <div className="selector-header animate-fade-in">
                    <h1>Choose Content Type</h1>
                    <p>Select the type of content you want to create</p>
                </div>

                <div className="content-types-grid">
                    {contentTypes.map((type, index) => (
                        <div
                            key={type.id}
                            className={`type-card animate-scale-in ${selectedType?.id === type.id ? 'selected' : ''}`}
                            style={{ animationDelay: `${index * 50}ms` }}
                            onClick={() => handleSelect(type)}
                        >
                            {selectedType?.id === type.id && (
                                <div className="selected-indicator">
                                    <CheckCircle size={24} />
                                </div>
                            )}
                            <div className="type-icon" style={{ color: type.color }}>
                                {type.icon}
                            </div>
                            <h3 className="type-name">{type.name}</h3>
                            <p className="type-description">{type.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ContentTypeSelector;
