import { useState, useRef } from 'react';
import { Save, Download, Share2, Edit2, Calendar, Clock, User, MapPin, X, Check } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import './TimetableView.css';

function TimetableView({ timetable, onSave, onBack, onEdit }) {
    const [selectedSection, setSelectedSection] = useState(timetable.sections[0]);
    const [showExportMenu, setShowExportMenu] = useState(false);
    const [editingCell, setEditingCell] = useState(null);
    const [editValues, setEditValues] = useState({});
    const [localTimetable, setLocalTimetable] = useState(timetable);
    const tableRef = useRef(null);

    const handleSave = () => {
        onSave(localTimetable);
        alert('Timetable saved successfully!');
    };

    const exportAsPNG = async () => {
        if (tableRef.current) {
            const canvas = await html2canvas(tableRef.current, { backgroundColor: '#ffffff', scale: 2 });
            const link = document.createElement('a');
            link.download = `${localTimetable.name}-Section-${selectedSection}.png`;
            link.href = canvas.toDataURL();
            link.click();
        }
        setShowExportMenu(false);
    };

    const exportAsPDF = async () => {
        if (tableRef.current) {
            const canvas = await html2canvas(tableRef.current, { backgroundColor: '#ffffff', scale: 2 });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('landscape', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`${localTimetable.name}-Section-${selectedSection}.pdf`);
        }
        setShowExportMenu(false);
    };

    const getDays = () => {
        const section = localTimetable.schedule[selectedSection];
        return Object.keys(section);
    };

    const getTimeSlots = () => {
        const section = localTimetable.schedule[selectedSection];
        const firstDay = Object.keys(section)[0];
        return section[firstDay] || [];
    };

    // ===== CELL EDITING =====
    const startEdit = (day, slotIndex, slot) => {
        if (slot.type === 'break') return;
        setEditingCell({ day, slotIndex });
        setEditValues({ subject: slot.subject || '', teacher: slot.teacher || '', room: slot.room || '' });
    };

    const cancelEdit = () => {
        setEditingCell(null);
        setEditValues({});
    };

    const saveEdit = (day, slotIndex) => {
        const updated = JSON.parse(JSON.stringify(localTimetable));
        const cell = updated.schedule[selectedSection][day][slotIndex];
        updated.schedule[selectedSection][day][slotIndex] = {
            ...cell,
            subject: editValues.subject,
            teacher: editValues.teacher,
            room: editValues.room
        };
        setLocalTimetable(updated);
        setEditingCell(null);
        setEditValues({});
    };

    const isEditing = (day, slotIndex) =>
        editingCell?.day === day && editingCell?.slotIndex === slotIndex;

    return (
        <div className="timetable-view">

            {/* ── Slim Action Bar (Back/Home handled by global TopBar) ── */}
            <div className="tv-action-bar">
                <div className="tv-action-left">
                    <h1 className="tv-title">{localTimetable.name}</h1>
                    <p className="timetable-meta">
                        <Calendar size={13} />
                        {new Date(localTimetable.createdAt).toLocaleDateString()}
                        <span className="meta-sep">•</span>
                        <Edit2 size={13} />
                        Click any cell to edit
                    </p>
                </div>
                <div className="tv-action-right">
                    <button onClick={handleSave} className="btn btn-outline btn-sm">
                        <Save size={15} />
                        Save Changes
                    </button>
                    <div className="export-dropdown">
                        <button
                            onClick={() => setShowExportMenu(!showExportMenu)}
                            className="btn btn-primary btn-sm"
                        >
                            <Download size={15} />
                            Export
                        </button>
                        {showExportMenu && (
                            <div className="dropdown-menu">
                                <button onClick={exportAsPNG}>
                                    <Download size={15} />
                                    Download as PNG
                                </button>
                                <button onClick={exportAsPDF}>
                                    <Download size={15} />
                                    Download as PDF
                                </button>
                                <button onClick={() => { alert('Excel export coming soon!'); setShowExportMenu(false); }}>
                                    <Download size={15} />
                                    Download as Excel
                                </button>
                                <button onClick={() => { alert('Share link: ' + window.location.href); setShowExportMenu(false); }}>
                                    <Share2 size={15} />
                                    Get Shareable Link
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* ── Main Content ── */}
            <main className="timetable-main">
                <div className="tv-main-inner">

                    {/* Section Selector */}
                    <div className="section-selector">
                        <h3>Select Section:</h3>
                        <div className="section-tabs">
                            {localTimetable.sections.map(section => (
                                <button
                                    key={section}
                                    className={`section-tab ${selectedSection === section ? 'active' : ''}`}
                                    onClick={() => { setSelectedSection(section); cancelEdit(); }}
                                >
                                    Section {section}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Timetable Grid */}
                    <div className="timetable-container" ref={tableRef}>
                        <div className="timetable-title">
                            <h2>{localTimetable.department} — Semester {localTimetable.semester}</h2>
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
                                                <Clock size={13} />
                                                {slot.time}
                                            </td>
                                            {getDays().map(day => {
                                                const daySlot = localTimetable.schedule[selectedSection][day][index];
                                                const editing = isEditing(day, index);
                                                return (
                                                    <td
                                                        key={day}
                                                        className={`schedule-cell ${daySlot.type === 'break' ? 'break-cell' : 'lecture-cell'} ${editing ? 'editing' : ''}`}
                                                        onClick={() => !editing && startEdit(day, index, daySlot)}
                                                    >
                                                        {daySlot.type === 'break' ? (
                                                            <div className="break-content">
                                                                <div className="break-label">🍽️ {daySlot.subject}</div>
                                                            </div>
                                                        ) : editing ? (
                                                            <div className="edit-cell" onClick={e => e.stopPropagation()}>
                                                                <input
                                                                    className="edit-input"
                                                                    placeholder="Subject"
                                                                    value={editValues.subject}
                                                                    onChange={e => setEditValues(v => ({ ...v, subject: e.target.value }))}
                                                                    autoFocus
                                                                />
                                                                <input
                                                                    className="edit-input edit-input--small"
                                                                    placeholder="Teacher"
                                                                    value={editValues.teacher}
                                                                    onChange={e => setEditValues(v => ({ ...v, teacher: e.target.value }))}
                                                                />
                                                                <input
                                                                    className="edit-input edit-input--small"
                                                                    placeholder="Room"
                                                                    value={editValues.room}
                                                                    onChange={e => setEditValues(v => ({ ...v, room: e.target.value }))}
                                                                />
                                                                <div className="edit-actions">
                                                                    <button className="edit-save-btn" onClick={() => saveEdit(day, index)} title="Save">
                                                                        <Check size={14} />
                                                                    </button>
                                                                    <button className="edit-cancel-btn" onClick={cancelEdit} title="Cancel">
                                                                        <X size={14} />
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <div className="lecture-content">
                                                                <div className="cell-edit-hint">
                                                                    <Edit2 size={12} />
                                                                </div>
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
                                <span>Lecture (click to edit)</span>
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
