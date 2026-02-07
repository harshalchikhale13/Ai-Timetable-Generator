import { useState } from 'react';
import { ArrowLeft, Calendar, Users, Clock, Building, Sparkles } from 'lucide-react';
import './TimetableGenerator.css';

function TimetableGenerator({ onGenerate, onBack, institutionData, onUpdateInstitution }) {
    const [step, setStep] = useState(1);
    const [config, setConfig] = useState({
        semester: '1',
        department: 'Computer Science',
        sections: ['A', 'B'],
        startTime: 540, // 9:00 AM in minutes
        endTime: 1020, // 5:00 PM in minutes
        lunchBreak: { start: 780, duration: 60 }, // 1:00 PM, 60 mins
        workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        slotDuration: 60
    });

    const [isGenerating, setIsGenerating] = useState(false);

    const departments = [
        'Computer Science',
        'Electronics',
        'Mechanical',
        'Civil',
        'Electrical',
        'Information Technology'
    ];

    const semesters = ['1', '2', '3', '4', '5', '6', '7', '8'];
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    const handleAddSection = () => {
        const nextSection = String.fromCharCode(65 + config.sections.length); // A, B, C, etc.
        setConfig({ ...config, sections: [...config.sections, nextSection] });
    };

    const handleRemoveSection = (section) => {
        setConfig({ ...config, sections: config.sections.filter(s => s !== section) });
    };

    const handleDayToggle = (day) => {
        if (config.workingDays.includes(day)) {
            setConfig({ ...config, workingDays: config.workingDays.filter(d => d !== day) });
        } else {
            setConfig({ ...config, workingDays: [...config.workingDays, day] });
        }
    };

    const formatTime = (minutes) => {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
    };

    const handleGenerate = () => {
        setIsGenerating(true);
        setTimeout(() => {
            onGenerate(config);
            setIsGenerating(false);
        }, 2000);
    };

    const renderStep1 = () => (
        <div className="generator-step animate-fade-in">
            <h2>Basic Information</h2>
            <p className="step-description">Enter the basic details for your timetable</p>

            <div className="form-grid">
                <div className="form-group">
                    <label className="label">
                        <Building size={18} />
                        Department
                    </label>
                    <select
                        className="input select"
                        value={config.department}
                        onChange={(e) => setConfig({ ...config, department: e.target.value })}
                    >
                        {departments.map(dept => (
                            <option key={dept} value={dept}>{dept}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label className="label">
                        <Calendar size={18} />
                        Semester
                    </label>
                    <select
                        className="input select"
                        value={config.semester}
                        onChange={(e) => setConfig({ ...config, semester: e.target.value })}
                    >
                        {semesters.map(sem => (
                            <option key={sem} value={sem}>Semester {sem}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="form-group">
                <label className="label">
                    <Users size={18} />
                    Sections
                </label>
                <div className="sections-list">
                    {config.sections.map(section => (
                        <div key={section} className="section-chip">
                            <span>Section {section}</span>
                            {config.sections.length > 1 && (
                                <button onClick={() => handleRemoveSection(section)} className="remove-btn">
                                    ×
                                </button>
                            )}
                        </div>
                    ))}
                    <button onClick={handleAddSection} className="btn btn-outline btn-sm">
                        + Add Section
                    </button>
                </div>
            </div>

            <button onClick={() => setStep(2)} className="btn btn-primary" style={{ width: '100%' }}>
                Next: Configure Timings
            </button>
        </div>
    );

    const renderStep2 = () => (
        <div className="generator-step animate-fade-in">
            <h2>Time Configuration</h2>
            <p className="step-description">Set up your daily schedule and working days</p>

            <div className="form-grid">
                <div className="form-group">
                    <label className="label">
                        <Clock size={18} />
                        Start Time
                    </label>
                    <input
                        type="time"
                        className="input"
                        value={formatTime(config.startTime)}
                        onChange={(e) => {
                            const [hours, mins] = e.target.value.split(':');
                            setConfig({ ...config, startTime: parseInt(hours) * 60 + parseInt(mins) });
                        }}
                    />
                </div>

                <div className="form-group">
                    <label className="label">
                        <Clock size={18} />
                        End Time
                    </label>
                    <input
                        type="time"
                        className="input"
                        value={formatTime(config.endTime)}
                        onChange={(e) => {
                            const [hours, mins] = e.target.value.split(':');
                            setConfig({ ...config, endTime: parseInt(hours) * 60 + parseInt(mins) });
                        }}
                    />
                </div>
            </div>

            <div className="form-grid">
                <div className="form-group">
                    <label className="label">
                        Lunch Break Start
                    </label>
                    <input
                        type="time"
                        className="input"
                        value={formatTime(config.lunchBreak.start)}
                        onChange={(e) => {
                            const [hours, mins] = e.target.value.split(':');
                            setConfig({
                                ...config,
                                lunchBreak: { ...config.lunchBreak, start: parseInt(hours) * 60 + parseInt(mins) }
                            });
                        }}
                    />
                </div>

                <div className="form-group">
                    <label className="label">
                        Break Duration (minutes)
                    </label>
                    <input
                        type="number"
                        className="input"
                        value={config.lunchBreak.duration}
                        min="30"
                        max="120"
                        step="15"
                        onChange={(e) => setConfig({
                            ...config,
                            lunchBreak: { ...config.lunchBreak, duration: parseInt(e.target.value) }
                        })}
                    />
                </div>
            </div>

            <div className="form-group">
                <label className="label">
                    Working Days
                </label>
                <div className="days-grid">
                    {days.map(day => (
                        <button
                            key={day}
                            className={`day-chip ${config.workingDays.includes(day) ? 'active' : ''}`}
                            onClick={() => handleDayToggle(day)}
                        >
                            {day.substring(0, 3)}
                        </button>
                    ))}
                </div>
            </div>

            <div className="button-group">
                <button onClick={() => setStep(1)} className="btn btn-outline">
                    Back
                </button>
                <button onClick={() => setStep(3)} className="btn btn-primary">
                    Next: Review & Generate
                </button>
            </div>
        </div>
    );

    const renderStep3 = () => (
        <div className="generator-step animate-fade-in">
            <h2>Review & Generate</h2>
            <p className="step-description">Review your configuration and generate the timetable</p>

            <div className="review-card">
                <div className="review-section">
                    <h3>Basic Information</h3>
                    <div className="review-item">
                        <span className="review-label">Department:</span>
                        <span className="review-value">{config.department}</span>
                    </div>
                    <div className="review-item">
                        <span className="review-label">Semester:</span>
                        <span className="review-value">Semester {config.semester}</span>
                    </div>
                    <div className="review-item">
                        <span className="review-label">Sections:</span>
                        <span className="review-value">{config.sections.join(', ')}</span>
                    </div>
                </div>

                <div className="review-section">
                    <h3>Schedule</h3>
                    <div className="review-item">
                        <span className="review-label">Timings:</span>
                        <span className="review-value">
                            {formatTime(config.startTime)} - {formatTime(config.endTime)}
                        </span>
                    </div>
                    <div className="review-item">
                        <span className="review-label">Lunch Break:</span>
                        <span className="review-value">
                            {formatTime(config.lunchBreak.start)} ({config.lunchBreak.duration} mins)
                        </span>
                    </div>
                    <div className="review-item">
                        <span className="review-label">Working Days:</span>
                        <span className="review-value">{config.workingDays.length} days/week</span>
                    </div>
                </div>
            </div>

            <div className="button-group">
                <button onClick={() => setStep(2)} className="btn btn-outline">
                    Back
                </button>
                <button
                    onClick={handleGenerate}
                    className="btn btn-primary"
                    disabled={isGenerating}
                >
                    {isGenerating ? (
                        <>
                            <Sparkles size={20} className="spinning" />
                            Generating...
                        </>
                    ) : (
                        <>
                            <Calendar size={20} />
                            Generate Timetable
                        </>
                    )}
                </button>
            </div>
        </div>
    );

    return (
        <div className="timetable-generator">
            <button onClick={onBack} className="back-button">
                <ArrowLeft size={20} />
                Back
            </button>

            <div className="container">
                <div className="generator-header">
                    <h1>Generate Timetable</h1>
                    <div className="step-indicator">
                        <div className={`step-dot ${step >= 1 ? 'active' : ''}`}>1</div>
                        <div className={`step-line ${step >= 2 ? 'active' : ''}`}></div>
                        <div className={`step-dot ${step >= 2 ? 'active' : ''}`}>2</div>
                        <div className={`step-line ${step >= 3 ? 'active' : ''}`}></div>
                        <div className={`step-dot ${step >= 3 ? 'active' : ''}`}>3</div>
                    </div>
                </div>

                <div className="generator-content">
                    {step === 1 && renderStep1()}
                    {step === 2 && renderStep2()}
                    {step === 3 && renderStep3()}
                </div>
            </div>
        </div>
    );
}

export default TimetableGenerator;
