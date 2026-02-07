import { Calendar, Clock, Users, Brain, Download, Share2, CheckCircle, Sparkles } from 'lucide-react';
import './LandingPage.css';

function LandingPage({ onGetStarted, onLogin, onDashboard, user }) {
    const features = [
        {
            icon: <Brain size={32} />,
            title: 'AI-Powered Generation',
            description: 'Intelligent algorithms create conflict-free timetables automatically'
        },
        {
            icon: <Calendar size={32} />,
            title: 'Multi-Semester Support',
            description: 'Generate timetables for multiple semesters and departments simultaneously'
        },
        {
            icon: <Users size={32} />,
            title: 'Teacher Management',
            description: 'Assign teachers efficiently while avoiding scheduling conflicts'
        },
        {
            icon: <Clock size={32} />,
            title: 'Flexible Scheduling',
            description: 'Customize time slots, breaks, and working days to fit your institution'
        },
        {
            icon: <CheckCircle size={32} />,
            title: 'Conflict Detection',
            description: 'Automatic detection and resolution of scheduling conflicts'
        },
        {
            icon: <Download size={32} />,
            title: 'Export & Print',
            description: 'Download timetables as PDF or Excel for easy distribution'
        }
    ];

    const benefits = [
        { title: 'Save Time', description: 'Generate timetables in minutes, not hours' },
        { title: 'Reduce Conflicts', description: 'AI ensures no overlapping classes' },
        { title: 'Optimize Resources', description: 'Efficient use of rooms and teachers' },
        { title: 'Easy Updates', description: 'Modify and regenerate anytime' }
    ];

    return (
        <div className="landing-page">
            {/* Navigation */}
            <nav className="landing-nav">
                <div className="container">
                    <div className="nav-content">
                        <div className="logo">
                            <Calendar size={28} className="logo-icon" />
                            <span className="logo-text">SmartSchedule</span>
                        </div>
                        <div className="nav-actions">
                            {user ? (
                                <>
                                    <span className="user-greeting">Hi, {user.name}!</span>
                                    <button onClick={onDashboard} className="btn btn-outline btn-sm">
                                        Dashboard
                                    </button>
                                </>
                            ) : (
                                <button onClick={onLogin} className="btn btn-ghost btn-sm">
                                    Sign In
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <div className="hero-content animate-fade-in">
                        <div className="hero-badge">
                            <Sparkles size={16} />
                            <span>AI-Powered Timetable Generator</span>
                        </div>
                        <h1 className="hero-title">
                            Generate Perfect
                            <span className="gradient-text"> College Timetables</span>
                            <br />
                            in Minutes
                        </h1>
                        <p className="hero-subtitle">
                            Automate your academic scheduling with our intelligent timetable generator.
                            Create conflict-free schedules for multiple departments, semesters, and sections
                            with just a few clicks.
                        </p>
                        <div className="hero-cta">
                            <button onClick={onGetStarted} className="btn btn-primary btn-lg">
                                <Calendar size={20} />
                                Generate Timetable
                            </button>
                            <button className="btn btn-outline btn-lg">
                                Watch Demo
                            </button>
                        </div>
                        <div className="hero-stats">
                            <div className="stat">
                                <div className="stat-value">1000+</div>
                                <div className="stat-label">Institutions</div>
                            </div>
                            <div className="stat">
                                <div className="stat-value">50K+</div>
                                <div className="stat-label">Timetables Generated</div>
                            </div>
                            <div className="stat">
                                <div className="stat-value">99%</div>
                                <div className="stat-label">Conflict-Free</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="content-types-section">
                <div className="container">
                    <h2 className="section-title">Why Choose SmartSchedule?</h2>
                    <p className="section-subtitle">
                        The most efficient way to manage academic scheduling
                    </p>
                    <div className="content-types-grid">
                        {benefits.map((benefit, index) => (
                            <div
                                key={benefit.title}
                                className="content-type-card animate-scale-in"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="content-type-count">
                                    <CheckCircle size={32} />
                                </div>
                                <div className="content-type-name">{benefit.title}</div>
                                <p style={{ fontSize: '0.875rem', color: 'var(--neutral-600)', margin: 0 }}>
                                    {benefit.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <h2 className="section-title">Powerful Features</h2>
                    <p className="section-subtitle">
                        Everything you need for perfect academic scheduling
                    </p>
                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div
                                key={feature.title}
                                className="feature-card animate-fade-in"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="feature-icon">{feature.icon}</div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-description">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="content-types-section" style={{ background: 'white' }}>
                <div className="container">
                    <h2 className="section-title">How It Works</h2>
                    <p className="section-subtitle">
                        Generate your timetable in 3 simple steps
                    </p>
                    <div className="features-grid" style={{ maxWidth: '900px', margin: '0 auto' }}>
                        <div className="feature-card">
                            <div className="feature-icon" style={{ background: 'linear-gradient(135deg, #0ea5e9, #06b6d4)' }}>
                                <span style={{ fontSize: '2rem', fontWeight: '800', color: 'white' }}>1</span>
                            </div>
                            <h3 className="feature-title">Enter Details</h3>
                            <p className="feature-description">
                                Provide department, semester, sections, and time preferences
                            </p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon" style={{ background: 'linear-gradient(135deg, #8b5cf6, #a855f7)' }}>
                                <span style={{ fontSize: '2rem', fontWeight: '800', color: 'white' }}>2</span>
                            </div>
                            <h3 className="feature-title">AI Generates</h3>
                            <p className="feature-description">
                                Our algorithm creates an optimized, conflict-free schedule
                            </p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon" style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
                                <span style={{ fontSize: '2rem', fontWeight: '800', color: 'white' }}>3</span>
                            </div>
                            <h3 className="feature-title">Export & Share</h3>
                            <p className="feature-description">
                                Download as PDF/Excel and share with students and faculty
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2 className="cta-title">Ready to Simplify Your Scheduling?</h2>
                        <p className="cta-subtitle">
                            Join hundreds of educational institutions using SmartSchedule
                        </p>
                        <button onClick={onGetStarted} className="btn btn-primary btn-lg">
                            <Calendar size={20} />
                            Start Generating Now
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="landing-footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-brand">
                            <div className="logo">
                                <Calendar size={24} className="logo-icon" />
                                <span className="logo-text">SmartSchedule</span>
                            </div>
                            <p className="footer-tagline">
                                AI-powered timetable generation for educational institutions
                            </p>
                        </div>
                        <div className="footer-links">
                            <div className="footer-column">
                                <h4>Product</h4>
                                <a href="#">Features</a>
                                <a href="#">Pricing</a>
                                <a href="#">Demo</a>
                            </div>
                            <div className="footer-column">
                                <h4>Resources</h4>
                                <a href="#">Documentation</a>
                                <a href="#">Tutorials</a>
                                <a href="#">Support</a>
                            </div>
                            <div className="footer-column">
                                <h4>Company</h4>
                                <a href="#">About</a>
                                <a href="#">Contact</a>
                                <a href="#">Privacy</a>
                            </div>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2026 SmartSchedule. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default LandingPage;
