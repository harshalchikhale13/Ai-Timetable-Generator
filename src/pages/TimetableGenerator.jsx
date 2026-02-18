import { useState } from 'react';
import { ArrowLeft, Calendar, Users, Clock, Building, Sparkles, Plus, Trash2, Coffee } from 'lucide-react';
import './TimetableGenerator.css';

function TimetableGenerator({ onGenerate, onBack, institutionData, onUpdateInstitution }) {
    const [step, setStep] = useState(1);
    const [config, setConfig] = useState({
        semester: '1',
        department: 'Computer Science',
        sections: ['A', 'B'],
        startTime: 540,   // 9:00 AM in minutes
        endTime: 1020,    // 5:00 PM in minutes
        workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        slotDuration: 60,
        breaks: [
            { id: 1, name: 'Lunch Break', startTime: '13:00', duration: 60 }
        ]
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
        const nextSection = String.fromCharCode(65 + config.sections.length);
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

    // ===== BREAK MANAGEMENT =====
    const handleAddBreak = () => {
        const newBreak = {
            id: Date.now(),
            name: 'Short Break',
            startTime: '11:00',
            duration: 15
        };
        setConfig({ ...config, breaks: [...config.breaks, newBreak] });
    };

    const handleRemoveBreak = (id) => {
        setConfig({ ...config, breaks: config.breaks.filter(b => b.id !== id) });
    };

    const handleBreakChange = (id, field, value) => {
        setConfig({
            ...config,
            breaks: config.breaks.map(b =>
                b.id === id ? { ...b, [field]: field === 'duration' ? parseInt(value) || 0 : value } : b
            )
        });
    };

    const handleGenerate = () => {
        setIsGenerating(true);
        // Convert breaks to legacy lunchBreak format for backend compatibility
        const primaryBreak = config.breaks[0];
        const [bh, bm] = (primaryBreak?.startTime || '13:00').split(':');
        const lunchBreak = {
            start: parseInt(bh) * 60 + parseInt(bm),
            duration: primaryBreak?.duration || 60
        };
        setTimeout(() => {
            onGenerate({ ...config, lunchBreak, allBreaks: config.breaks });
            setIsGenerating(false);
        }, 2000);
    };

    const stepLabels = ['Basic Info', 'Time & Breaks', 'Review'];

    const renderStep1 = () => (
        <div className="generator-step animate-fade-in">
            <div className="step-header">
                <h2>Basic Information</h2>
                <p className="step-description">Enter the basic details for your timetable</p>
            </div>

            <div className="form-grid">
                <div className="form-group">
                    <label className="label">
                        <Building size={16} />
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
                        <Calendar size={16} />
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
                    <Users size={16} />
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
                        <Plus size={14} />
                        Add Section
                    </button>
                </div>
            </div>

            <button onClick={() => setStep(2)} className="btn btn-primary btn-full">
                Next: Configure Timings
                <Calendar size={18} />
            </button>
        </div>
    );

    const renderStep2 = () => (
        <div className="generator-step animate-fade-in">
            <div className="step-header">
                <h2>Time Configuration</h2>
                <p className="step-description">Set up your daily schedule, breaks, and working days</p>
            </div>

            <div className="form-grid">
                <div className="form-group">
                    <label className="label">
                        <Clock size={16} />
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
                        <Clock size={16} />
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

            {/* ===== MULTIPLE BREAKS ===== */}
            <div className="breaks-section">
                <div className="breaks-header">
                    <div className="breaks-title">
                        <Coffee size={18} />
                        <span>Breaks</span>
                        <span className="breaks-count">{config.breaks.length}</span>
                    </div>
                    <button onClick={handleAddBreak} className="btn btn-outline btn-sm">
                        <Plus size={14} />
                        Add Break
                    </button>
                </div>

                <div className="breaks-list">
                    {config.breaks.map((brk, index) => (
                        <div key={brk.id} className="break-card">
                            <div className="break-card-header">
                                <div className="break-index">Break {index + 1}</div>
                                {config.breaks.length > 1 && (
                                    <button
                                        onClick={() => handleRemoveBreak(brk.id)}
                                        className="break-delete-btn"
                                        title="Remove break"
                                    >
                                        <Trash2 size={15} />
                                    </button>
                                )}
                            </div>
                            <div className="break-fields">
                                <div className="form-group">
                                    <label className="label">Break Name</label>
                                    <input
                                        type="text"
                                        className="input"
                                        value={brk.name}
                                        onChange={(e) => handleBreakChange(brk.id, 'name', e.target.value)}
                                        placeholder="e.g. Lunch Break"
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="label">Start Time</label>
                                    <input
                                        type="time"
                                        className="input"
                                        value={brk.startTime}
                                        onChange={(e) => handleBreakChange(brk.id, 'startTime', e.target.value)}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="label">Duration (min)</label>
                                    <input
                                        type="number"
                                        className="input"
                                        value={brk.duration}
                                        min="5"
                                        max="120"
                                        step="5"
                                        onChange={(e) => handleBreakChange(brk.id, 'duration', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="form-group">
                <label className="label">Working Days</label>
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
                    <ArrowLeft size={16} />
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
            <div className="step-header">
                <h2>Review & Generate</h2>
                <p className="step-description">Review your configuration and generate the timetable</p>
            </div>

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
                            {formatTime(config.startTime)} – {formatTime(config.endTime)}
                        </span>
                    </div>
                    <div className="review-item">
                        <span className="review-label">Working Days:</span>
                        <span className="review-value">{config.workingDays.length} days/week</span>
                    </div>
                    <div className="review-item">
                        <span className="review-label">Breaks:</span>
                        <span className="review-value">{config.breaks.length} break(s)</span>
                    </div>
                </div>

                <div className="review-section">
                    <h3>Breaks Summary</h3>
                    {config.breaks.map((brk, i) => (
                        <div key={brk.id} className="review-item">
                            <span className="review-label">{brk.name}:</span>
                            <span className="review-value">{brk.startTime} ({brk.duration} min)</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="button-group">
                <button onClick={() => setStep(2)} className="btn btn-outline">
                    <ArrowLeft size={16} />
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
            <div className="generator-wrapper">
                <div className="generator-header">
                    <h1>Generate Timetable</h1>
                    <p className="generator-subtitle">Configure your schedule in a few simple steps</p>
                    <div className="step-indicator">
                        {stepLabels.map((label, i) => (
                            <div key={label} className="step-indicator-item">
                                <div className={`step-dot ${step >= i + 1 ? 'active' : ''} ${step === i + 1 ? 'current' : ''}`}>
                                    {step > i + 1 ? '✓' : i + 1}
                                </div>
                                <span className={`step-label ${step >= i + 1 ? 'active' : ''}`}>{label}</span>
                                {i < stepLabels.length - 1 && (
                                    <div className={`step-line ${step > i + 1 ? 'active' : ''}`}></div>
                                )}
                            </div>
                        ))}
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
