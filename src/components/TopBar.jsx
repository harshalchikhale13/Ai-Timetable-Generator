import { ArrowLeft, Home, Calendar, Settings, LogOut, User } from 'lucide-react';
import './TopBar.css';

const PAGE_LABELS = {
    landing: 'Home',
    auth: 'Sign In',
    dashboard: 'Dashboard',
    aiprompt: 'AI Enhancement',
    generator: 'Generate Timetable',
    view: 'Timetable View',
    settings: 'Institution Settings',
};

function TopBar({ currentPage, history, onBack, onHome, onDashboard, user, onLogout }) {
    const canGoBack = history.length > 1;
    const label = PAGE_LABELS[currentPage] || currentPage;

    // Build breadcrumb from history
    const crumbs = history.map(p => PAGE_LABELS[p] || p);

    return (
        <header className="topbar">
            <div className="topbar-left">
                {/* Back Button */}
                <button
                    className={`topbar-btn topbar-btn--back ${!canGoBack ? 'disabled' : ''}`}
                    onClick={onBack}
                    disabled={!canGoBack}
                    title="Go back"
                >
                    <ArrowLeft size={18} />
                    <span>Back</span>
                </button>

                {/* Home Button */}
                <button
                    className="topbar-btn topbar-btn--home"
                    onClick={onHome}
                    title="Go to Home"
                >
                    <Home size={16} />
                    <span>Home</span>
                </button>

                {/* Breadcrumb */}
                <nav className="topbar-breadcrumb" aria-label="breadcrumb">
                    {crumbs.map((crumb, i) => (
                        <span key={i} className="breadcrumb-item">
                            {i > 0 && <span className="breadcrumb-sep">/</span>}
                            <span className={i === crumbs.length - 1 ? 'breadcrumb-current' : 'breadcrumb-link'}>
                                {crumb}
                            </span>
                        </span>
                    ))}
                </nav>
            </div>

            <div className="topbar-center">
                {/* Logo */}
                <button className="topbar-logo" onClick={onHome}>
                    <div className="topbar-logo-icon">
                        <Calendar size={18} />
                    </div>
                    <span className="topbar-logo-text">SmartSchedule</span>
                </button>
            </div>

            <div className="topbar-right">
                {user ? (
                    <>
                        {currentPage !== 'dashboard' && (
                            <button
                                className="topbar-btn topbar-btn--dashboard"
                                onClick={onDashboard}
                                title="Dashboard"
                            >
                                <User size={16} />
                                <span>Dashboard</span>
                            </button>
                        )}
                        {currentPage !== 'settings' && (
                            <button
                                className="topbar-btn topbar-btn--settings"
                                onClick={() => onDashboard('settings')}
                                title="Settings"
                            >
                                <Settings size={16} />
                            </button>
                        )}
                        <div className="topbar-user">
                            <div className="topbar-avatar">
                                {user.name?.charAt(0).toUpperCase()}
                            </div>
                            <span className="topbar-username">{user.name}</span>
                        </div>
                        <button
                            className="topbar-btn topbar-btn--logout"
                            onClick={onLogout}
                            title="Sign out"
                        >
                            <LogOut size={16} />
                        </button>
                    </>
                ) : (
                    <button
                        className="topbar-btn topbar-btn--primary"
                        onClick={() => onDashboard('auth')}
                    >
                        Sign In
                    </button>
                )}
            </div>
        </header>
    );
}

export default TopBar;
