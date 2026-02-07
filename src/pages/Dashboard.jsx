import { Plus, LogOut, Search, Grid, List, MoreVertical, Edit2, Copy, Trash2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import './Dashboard.css';

function Dashboard({ user, designs, onNewDesign, onEditDesign, onDeleteDesign, onDuplicateDesign, onLogout }) {
    const [viewMode, setViewMode] = useState('grid');
    const [searchQuery, setSearchQuery] = useState('');
    const [activeMenu, setActiveMenu] = useState(null);

    const filteredDesigns = designs.filter(design =>
        design.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    const handleMenuToggle = (designId) => {
        setActiveMenu(activeMenu === designId ? null : designId);
    };

    return (
        <div className="dashboard">
            {/* Header */}
            <header className="dashboard-header">
                <div className="container-fluid">
                    <div className="header-content">
                        <div className="logo">
                            <Sparkles size={28} className="logo-icon" />
                            <span className="logo-text">ContentGen</span>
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
                            <h1>My Designs</h1>
                            <p className="page-subtitle">
                                {designs.length} {designs.length === 1 ? 'design' : 'designs'} created
                            </p>
                        </div>
                        <button onClick={onNewDesign} className="btn btn-primary">
                            <Plus size={20} />
                            New Design
                        </button>
                    </div>

                    {/* Toolbar */}
                    <div className="toolbar">
                        <div className="search-box">
                            <Search size={20} className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search designs..."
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

                    {/* Designs Grid/List */}
                    {filteredDesigns.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-icon">
                                <Sparkles size={64} />
                            </div>
                            <h2>No designs yet</h2>
                            <p>Create your first design to get started</p>
                            <button onClick={onNewDesign} className="btn btn-primary">
                                <Plus size={20} />
                                Create Design
                            </button>
                        </div>
                    ) : (
                        <div className={`designs-${viewMode}`}>
                            {filteredDesigns.map((design) => (
                                <div key={design.id} className="design-card">
                                    <div className="design-preview" onClick={() => onEditDesign(design)}>
                                        <div className="preview-content" style={{ background: design.theme.backgroundColor }}>
                                            <div className="preview-title" style={{ color: design.theme.textColor }}>
                                                {design.topic}
                                            </div>
                                            <div className="preview-type">{design.contentType.name}</div>
                                        </div>
                                    </div>
                                    <div className="design-info">
                                        <div className="design-details">
                                            <h3 className="design-name">{design.name}</h3>
                                            <p className="design-date">{formatDate(design.createdAt)}</p>
                                        </div>
                                        <div className="design-actions">
                                            <button
                                                className="action-menu-btn"
                                                onClick={() => handleMenuToggle(design.id)}
                                            >
                                                <MoreVertical size={20} />
                                            </button>
                                            {activeMenu === design.id && (
                                                <div className="action-menu">
                                                    <button onClick={() => {
                                                        onEditDesign(design);
                                                        setActiveMenu(null);
                                                    }}>
                                                        <Edit2 size={16} />
                                                        Edit
                                                    </button>
                                                    <button onClick={() => {
                                                        onDuplicateDesign(design);
                                                        setActiveMenu(null);
                                                    }}>
                                                        <Copy size={16} />
                                                        Duplicate
                                                    </button>
                                                    <button
                                                        className="danger"
                                                        onClick={() => {
                                                            if (confirm('Are you sure you want to delete this design?')) {
                                                                onDeleteDesign(design.id);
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
