import { useState } from 'react';
import AIPromptEnhancer from '../components/AIPromptEnhancer';
import './AIDemo.css';

function AIDemo({ onBack }) {
    const [demoConfig] = useState({
        department: 'Computer Science',
        semester: '5',
        sections: ['A', 'B', 'C'],
        startTime: 540,
        endTime: 1020,
        lunchBreak: { start: 780, duration: 60 },
        workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
    });

    const handleEnhance = (enhanced) => {
        console.log('Enhanced configuration:', enhanced);
        alert('AI Enhancement applied! Check console for details.');
    };

    const handleSkip = () => {
        alert('Skipped AI enhancement');
    };

    return (
        <div className="ai-demo-page">
            <AIPromptEnhancer
                config={demoConfig}
                onEnhance={handleEnhance}
                onSkip={handleSkip}
            />
        </div>
    );
}

export default AIDemo;
