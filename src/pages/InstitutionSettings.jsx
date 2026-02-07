import { useState } from 'react';
import { ArrowLeft, Plus, Trash2, Save, Users, BookOpen, Building2, GraduationCap } from 'lucide-react';
import './InstitutionSettings.css';

function InstitutionSettings({ institutionData, onSave, onBack }) {
    const [data, setData] = useState(institutionData || {
        name: '',
        departments: ['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Electrical', 'Information Technology'],
        teachers: [],
        rooms: [],
        subjects: []
    });

    const [activeTab, setActiveTab] = useState('teachers');
    const [newTeacher, setNewTeacher] = useState({ name: '', department: '', specialization: '', experience: '' });
    const [newSubject, setNewSubject] = useState({ name: '', department: '', type: 'Theory', credits: '3' });
    const [newRoom, setNewRoom] = useState({ name: '', type: 'Classroom', capacity: '60', facilities: '' });

    const handleAddTeacher = () => {
        if (newTeacher.name && newTeacher.department) {
            setData({
                ...data,
                teachers: [...data.teachers, { ...newTeacher, id: Date.now() }]
            });
            setNewTeacher({ name: '', department: '', specialization: '', experience: '' });
        }
    };

    const handleRemoveTeacher = (id) => {
        setData({
            ...data,
            teachers: data.teachers.filter(t => t.id !== id)
        });
    };

    const handleAddSubject = () => {
        if (newSubject.name && newSubject.department) {
            setData({
                ...data,
                subjects: [...data.subjects, { ...newSubject, id: Date.now() }]
            });
            setNewSubject({ name: '', department: '', type: 'Theory', credits: '3' });
        }
    };

    const handleRemoveSubject = (id) => {
        setData({
            ...data,
            subjects: data.subjects.filter(s => s.id !== id)
        });
    };

    const handleAddRoom = () => {
        if (newRoom.name && newRoom.type) {
            setData({
                ...data,
                rooms: [...data.rooms, { ...newRoom, id: Date.now() }]
            });
            setNewRoom({ name: '', type: 'Classroom', capacity: '60', facilities: '' });
        }
    };

    const handleRemoveRoom = (id) => {
        setData({
            ...data,
            rooms: data.rooms.filter(r => r.id !== id)
        });
    };

    const handleSave = () => {
        onSave(data);
        alert('Institution settings saved successfully!');
    };

    return (
        <div className="institution-settings">
            <div className="settings-header">
                <button onClick={onBack} className="back-button">
                    <ArrowLeft size={20} />
                    Back
                </button>
                <div className="header-content">
                    <h1>Institution Settings</h1>
                    <p>Manage teachers, subjects, and rooms for your institution</p>
                </div>
                <button onClick={handleSave} className="btn btn-primary">
                    <Save size={20} />
                    Save Changes
                </button>
            </div>

            <div className="settings-container">
                <div className="settings-tabs">
                    <button
                        className={`tab ${activeTab === 'teachers' ? 'active' : ''}`}
                        onClick={() => setActiveTab('teachers')}
                    >
                        <Users size={20} />
                        Teachers ({data.teachers.length})
                    </button>
                    <button
                        className={`tab ${activeTab === 'subjects' ? 'active' : ''}`}
                        onClick={() => setActiveTab('subjects')}
                    >
                        <BookOpen size={20} />
                        Subjects ({data.subjects.length})
                    </button>
                    <button
                        className={`tab ${activeTab === 'rooms' ? 'active' : ''}`}
                        onClick={() => setActiveTab('rooms')}
                    >
                        <Building2 size={20} />
                        Rooms ({data.rooms.length})
                    </button>
                </div>

                <div className="settings-content">
                    {/* Teachers Tab */}
                    {activeTab === 'teachers' && (
                        <div className="tab-content">
                            <div className="add-section">
                                <h2>Add New Teacher</h2>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label>Teacher Name *</label>
                                        <input
                                            type="text"
                                            className="input"
                                            placeholder="e.g., Dr. Sarah Johnson"
                                            value={newTeacher.name}
                                            onChange={(e) => setNewTeacher({ ...newTeacher, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Department *</label>
                                        <select
                                            className="input select"
                                            value={newTeacher.department}
                                            onChange={(e) => setNewTeacher({ ...newTeacher, department: e.target.value })}
                                        >
                                            <option value="">Select Department</option>
                                            {data.departments.map(dept => (
                                                <option key={dept} value={dept}>{dept}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Specialization</label>
                                        <input
                                            type="text"
                                            className="input"
                                            placeholder="e.g., AI/ML, Networks"
                                            value={newTeacher.specialization}
                                            onChange={(e) => setNewTeacher({ ...newTeacher, specialization: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Experience</label>
                                        <input
                                            type="text"
                                            className="input"
                                            placeholder="e.g., 10 years"
                                            value={newTeacher.experience}
                                            onChange={(e) => setNewTeacher({ ...newTeacher, experience: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <button onClick={handleAddTeacher} className="btn btn-primary">
                                    <Plus size={20} />
                                    Add Teacher
                                </button>
                            </div>

                            <div className="list-section">
                                <h2>All Teachers ({data.teachers.length})</h2>
                                {data.teachers.length === 0 ? (
                                    <div className="empty-state">
                                        <GraduationCap size={48} />
                                        <p>No teachers added yet</p>
                                        <span>Add your first teacher above</span>
                                    </div>
                                ) : (
                                    <div className="items-list">
                                        {data.teachers.map(teacher => (
                                            <div key={teacher.id} className="item-card">
                                                <div className="item-info">
                                                    <h3>{teacher.name}</h3>
                                                    <div className="item-details">
                                                        <span className="badge">{teacher.department}</span>
                                                        {teacher.specialization && <span className="detail">{teacher.specialization}</span>}
                                                        {teacher.experience && <span className="detail">{teacher.experience}</span>}
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => handleRemoveTeacher(teacher.id)}
                                                    className="btn-icon btn-danger"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Subjects Tab */}
                    {activeTab === 'subjects' && (
                        <div className="tab-content">
                            <div className="add-section">
                                <h2>Add New Subject</h2>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label>Subject Name *</label>
                                        <input
                                            type="text"
                                            className="input"
                                            placeholder="e.g., Data Structures"
                                            value={newSubject.name}
                                            onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Department *</label>
                                        <select
                                            className="input select"
                                            value={newSubject.department}
                                            onChange={(e) => setNewSubject({ ...newSubject, department: e.target.value })}
                                        >
                                            <option value="">Select Department</option>
                                            {data.departments.map(dept => (
                                                <option key={dept} value={dept}>{dept}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Type</label>
                                        <select
                                            className="input select"
                                            value={newSubject.type}
                                            onChange={(e) => setNewSubject({ ...newSubject, type: e.target.value })}
                                        >
                                            <option value="Theory">Theory</option>
                                            <option value="Practical">Practical</option>
                                            <option value="Lab">Lab</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Credits</label>
                                        <input
                                            type="number"
                                            className="input"
                                            placeholder="3"
                                            value={newSubject.credits}
                                            onChange={(e) => setNewSubject({ ...newSubject, credits: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <button onClick={handleAddSubject} className="btn btn-primary">
                                    <Plus size={20} />
                                    Add Subject
                                </button>
                            </div>

                            <div className="list-section">
                                <h2>All Subjects ({data.subjects.length})</h2>
                                {data.subjects.length === 0 ? (
                                    <div className="empty-state">
                                        <BookOpen size={48} />
                                        <p>No subjects added yet</p>
                                        <span>Add your first subject above</span>
                                    </div>
                                ) : (
                                    <div className="items-list">
                                        {data.subjects.map(subject => (
                                            <div key={subject.id} className="item-card">
                                                <div className="item-info">
                                                    <h3>{subject.name}</h3>
                                                    <div className="item-details">
                                                        <span className="badge">{subject.department}</span>
                                                        <span className="detail">{subject.type}</span>
                                                        <span className="detail">{subject.credits} Credits</span>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => handleRemoveSubject(subject.id)}
                                                    className="btn-icon btn-danger"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Rooms Tab */}
                    {activeTab === 'rooms' && (
                        <div className="tab-content">
                            <div className="add-section">
                                <h2>Add New Room</h2>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label>Room Name *</label>
                                        <input
                                            type="text"
                                            className="input"
                                            placeholder="e.g., CS Lab 1, Room 201"
                                            value={newRoom.name}
                                            onChange={(e) => setNewRoom({ ...newRoom, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Type *</label>
                                        <select
                                            className="input select"
                                            value={newRoom.type}
                                            onChange={(e) => setNewRoom({ ...newRoom, type: e.target.value })}
                                        >
                                            <option value="Classroom">Classroom</option>
                                            <option value="Lab">Lab</option>
                                            <option value="Workshop">Workshop</option>
                                            <option value="Seminar Hall">Seminar Hall</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Capacity</label>
                                        <input
                                            type="number"
                                            className="input"
                                            placeholder="60"
                                            value={newRoom.capacity}
                                            onChange={(e) => setNewRoom({ ...newRoom, capacity: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Facilities</label>
                                        <input
                                            type="text"
                                            className="input"
                                            placeholder="e.g., Projector, AC, Computers"
                                            value={newRoom.facilities}
                                            onChange={(e) => setNewRoom({ ...newRoom, facilities: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <button onClick={handleAddRoom} className="btn btn-primary">
                                    <Plus size={20} />
                                    Add Room
                                </button>
                            </div>

                            <div className="list-section">
                                <h2>All Rooms ({data.rooms.length})</h2>
                                {data.rooms.length === 0 ? (
                                    <div className="empty-state">
                                        <Building2 size={48} />
                                        <p>No rooms added yet</p>
                                        <span>Add your first room above</span>
                                    </div>
                                ) : (
                                    <div className="items-list">
                                        {data.rooms.map(room => (
                                            <div key={room.id} className="item-card">
                                                <div className="item-info">
                                                    <h3>{room.name}</h3>
                                                    <div className="item-details">
                                                        <span className="badge">{room.type}</span>
                                                        <span className="detail">Capacity: {room.capacity}</span>
                                                        {room.facilities && <span className="detail">{room.facilities}</span>}
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => handleRemoveRoom(room.id)}
                                                    className="btn-icon btn-danger"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default InstitutionSettings;
