import { useState, useRef } from 'react';
import { ArrowLeft, Save, Download, Share2, Edit, Calendar, Clock, User, MapPin } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import './TimetableView.css';

function TimetableView({ timetable, onSave, onBack, onEdit }) {
    const [selectedSection, setSelectedSection] = useState(timetable.sections[0]);
    const [showExportMenu, setShowExportMenu] = useState(false);
    const tableRef = useRef(null);

    const handleSave = () => {
        onSave(timetable);
        alert('Timetable saved successfully!');
    };

    const exportAsPNG = async () => {
        if (tableRef.current) {
            const canvas = await html2canvas(tableRef.current, {
                backgroundColor: '#ffffff',
                scale: 2
            });
            const link = document.createElement('a');
            link.download = `${timetable.name}-Section-${selectedSection}.png`;
            link.href = canvas.toDataURL();
            link.click();
        }
    };

    const exportAsPDF = async () => {
        if (tableRef.current) {
            const canvas = await html2canvas(tableRef.current, {
                backgroundColor: '#ffffff',
                scale: 2
            });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('landscape', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`${timetable.name}-Section-${selectedSection}.pdf`);
        }
    };

    const getDays = () => {
        const section = timetable.schedule[selectedSection];
        return Object.keys(section);
    };

    const getTimeSlots = () => {
        const section = timetable.schedule[selectedSection];
        const firstDay = Object.keys(section)[0];
        return section[firstDay] || [];
    };

    return (
        <div className="timetable-view">
            {/* Header */}
            <header className="timetable-header">
                <div className="container-fluid">
                    <div className="header-content">
                        <div className="header-left">
                            <button onClick={onBack} className="btn btn-ghost btn-sm">
                                <ArrowLeft size={18} />
                                Back
                            </button>
                            <div className="timetable-info">
                                <h1>{timetable.name}</h1>
                                <p className="timetable-meta">
                                    <Calendar size={16} />
                                    Created {new Date(timetable.createdAt).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                        <div className="header-actions">
                            <button onClick={handleSave} className="btn btn-outline btn-sm">
                                <Save size={18} />
                                Save
                            </button>
                            <div className="export-dropdown">
                                <button
                                    onClick={() => setShowExportMenu(!showExportMenu)}
                                    className="btn btn-primary btn-sm"
                                >
                                    <Download size={18} />
                                    Export
                                </button>
                                {showExportMenu && (
                                    <div className="dropdown-menu">
                                        <button onClick={exportAsPNG}>
                                            <Download size={16} />
                                            Download as PNG
                                        </button>
                                        <button onClick={exportAsPDF}>
                                            <Download size={16} />
                                            Download as PDF
                                        </button>
                                        <button onClick={() => alert('Excel export coming soon!')}>
                                            <Download size={16} />
                                            Download as Excel
                                        </button>
                                        <button onClick={() => alert('Share link: ' + window.location.href)}>
                                            <Share2 size={16} />
                                            Get Shareable Link
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="timetable-main">
                <div className="container-fluid">
                    {/* Section Selector */}
                    <div className="section-selector">
                        <h3>Select Section:</h3>
                        <div className="section-tabs">
                            {timetable.sections.map(section => (
                                <button
                                    key={section}
                                    className={`section-tab ${selectedSection === section ? 'active' : ''}`}
                                    onClick={() => setSelectedSection(section)}
                                >
                                    Section {section}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Timetable */}
                    <div className="timetable-container" ref={tableRef}>
                        <div className="timetable-title">
                            <h2>{timetable.department} - Semester {timetable.semester}</h2>
                            <h3>Section {selectedSection}</h3>
                        </div>

                        <div className="timetable-grid">
                            <table className="timetable-table">
                                <thead>
                                    <tr>
                                        <th className="time-column">Time</th>
                                        {getDays().map(day => (
                                            <th key={day} className="day-column">{day}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {getTimeSlots().map((slot, index) => (
                                        <tr key={index}>
                                            <td className="time-cell">
                                                <Clock size={14} />
                                                {slot.time}
                                            </td>
                                            {getDays().map(day => {
                                                const daySlot = timetable.schedule[selectedSection][day][index];
                                                return (
                                                    <td
                                                        key={day}
                                                        className={`schedule-cell ${daySlot.type === 'break' ? 'break-cell' : 'lecture-cell'}`}
                                                    >
                                                        {daySlot.type === 'break' ? (
                                                            <div className="break-content">
                                                                <div className="subject-name">🍽️ {daySlot.subject}</div>
                                                            </div>
                                                        ) : (
                                                            <div className="lecture-content">
                                                                <div className="subject-name">{daySlot.subject}</div>
                                                                <div className="lecture-details">
                                                                    <span className="teacher">
                                                                        <User size={12} />
                                                                        {daySlot.teacher}
                                                                    </span>
                                                                    <span className="room">
                                                                        <MapPin size={12} />
                                                                        {daySlot.room}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Legend */}
                    <div className="timetable-legend">
                        <h4>Legend:</h4>
                        <div className="legend-items">
                            <div className="legend-item">
                                <div className="legend-color lecture"></div>
                                <span>Lecture</span>
                            </div>
                            <div className="legend-item">
                                <div className="legend-color break"></div>
                                <span>Break</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default TimetableView;
