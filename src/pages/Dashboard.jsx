import { Plus, LogOut, Search, Grid, List, MoreVertical, Eye, Trash2, Calendar, Sparkles, Settings } from 'lucide-react';
import { useState } from 'react';
import './Dashboard.css';

function Dashboard({ user, timetables, onNewTimetable, onViewTimetable, onDeleteTimetable, onLogout, onSettings }) {
    const [viewMode, setViewMode] = useState('grid');
    const [searchQuery, setSearchQuery] = useState('');
    const [activeMenu, setActiveMenu] = useState(null);

    const filteredTimetables = timetables.filter(timetable =>
        timetable.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    const handleMenuToggle = (timetableId) => {
        setActiveMenu(activeMenu === timetableId ? null : timetableId);
    };

    return (
        <div className="dashboard">
            {/* Header */}
            <header className="dashboard-header">
                <div className="container-fluid">
                    <div className="header-content">
                        <div className="logo">
                            <Calendar size={28} className="logo-icon" />
                            <span className="logo-text">SmartSchedule</span>
                        </div>
                        <div className="header-actions">
                            <div className="user-info">
                                <div className="user-avatar">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <span className="user-name">{user.name}</span>
                            </div>
                            <button onClick={onLogout} className="btn btn-ghost btn-sm">
                                <LogOut size={18} />
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="dashboard-main">
                <div className="container-fluid">
                    {/* Page Header */}
                    <div className="page-header">
                        <div>
                            <h1>My Timetables</h1>
                            <p className="page-subtitle">
                                {timetables.length} {timetables.length === 1 ? 'timetable' : 'timetables'} created
                            </p>
                        </div>
                        <div className="header-buttons">
                            <button onClick={onSettings} className="btn btn-outline">
                                <Settings size={20} />
                                Manage Teachers & Subjects
                            </button>
                            <button onClick={onNewTimetable} className="btn btn-primary">
                                <Plus size={20} />
                                New Timetable
                            </button>
                        </div>
                    </div>

                    {/* Toolbar */}
                    <div className="toolbar">
                        <div className="search-box">
                            <Search size={20} className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search timetables..."
                                className="search-input"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="view-toggle">
                            <button
                                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                                onClick={() => setViewMode('grid')}
                            >
                                <Grid size={20} />
                            </button>
                            <button
                                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                                onClick={() => setViewMode('list')}
                            >
                                <List size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Timetables Grid/List */}
                    {filteredTimetables.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-icon">
                                <Calendar size={64} />
                            </div>
                            <h2>No timetables yet</h2>
                            <p>Create your first timetable to get started</p>
                            <button onClick={onNewTimetable} className="btn btn-primary">
                                <Plus size={20} />
                                Create Timetable
                            </button>
                        </div>
                    ) : (
                        <div className={`designs-${viewMode}`}>
                            {filteredTimetables.map((timetable) => (
                                <div key={timetable.id} className="design-card">
                                    <div className="design-preview" onClick={() => onViewTimetable(timetable)}>
                                        <div className="preview-content" style={{ background: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)' }}>
                                            <div className="preview-title" style={{ color: '#0c4a6e' }}>
                                                {timetable.department}
                                            </div>
                                            <div className="preview-type">Semester {timetable.semester}</div>
                                            <div className="timetable-stats">
                                                <span className="stat-badge">
                                                    <Calendar size={14} />
                                                    {timetable.sections.length} Sections
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="design-info">
                                        <div className="design-details">
                                            <h3 className="design-name">{timetable.name}</h3>
                                            <p className="design-date">{formatDate(timetable.createdAt)}</p>
                                        </div>
                                        <div className="design-actions">
                                            <button
                                                className="action-menu-btn"
                                                onClick={() => handleMenuToggle(timetable.id)}
                                            >
                                                <MoreVertical size={20} />
                                            </button>
                                            {activeMenu === timetable.id && (
                                                <div className="action-menu">
                                                    <button onClick={() => {
                                                        onViewTimetable(timetable);
                                                        setActiveMenu(null);
                                                    }}>
                                                        <Eye size={16} />
                                                        View
                                                    </button>
                                                    <button
                                                        className="danger"
                                                        onClick={() => {
                                                            if (confirm('Are you sure you want to delete this timetable?')) {
                                                                onDeleteTimetable(timetable.id);
                                                            }
                                                            setActiveMenu(null);
                                                        }}
                                                    >
                                                        <Trash2 size={16} />
                                                        Delete
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

export default Dashboard;
