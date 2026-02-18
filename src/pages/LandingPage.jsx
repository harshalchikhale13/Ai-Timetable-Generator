import { Calendar, Clock, Users, Brain, Download, CheckCircle, Sparkles, ArrowRight, Zap, Shield, BarChart3 } from 'lucide-react';
import './LandingPage.css';

function LandingPage({ onGetStarted, onLogin, onDashboard, user }) {
    const features = [
        {
            icon: <Brain size={28} />,
            title: 'AI-Powered Generation',
            description: 'Intelligent CSP algorithms create conflict-free timetables automatically in seconds.',
            color: 'purple'
        },
        {
            icon: <Calendar size={28} />,
            title: 'Multi-Semester Support',
            description: 'Generate timetables for multiple semesters and departments simultaneously.',
            color: 'blue'
        },
        {
            icon: <Users size={28} />,
            title: 'Teacher Management',
            description: 'Assign faculty efficiently while avoiding scheduling conflicts and double bookings.',
            color: 'green'
        },
        {
            icon: <Clock size={28} />,
            title: 'Flexible Scheduling',
            description: 'Customize time slots, multiple breaks, and working days to fit your institution.',
            color: 'orange'
        },
        {
            icon: <Shield size={28} />,
            title: 'Conflict Detection',
            description: 'Automatic detection and resolution of scheduling conflicts in real-time.',
            color: 'red'
        },
        {
            icon: <Download size={28} />,
            title: 'Export & Share',
            description: 'Download timetables as PDF or PNG for easy distribution to students and staff.',
            color: 'teal'
        }
    ];

    const steps = [
        {
            number: '01',
            title: 'Configure Details',
            description: 'Enter department, semester, sections, and your time preferences with multiple break support.',
            gradient: 'linear-gradient(135deg, #0ea5e9, #06b6d4)'
        },
        {
            number: '02',
            title: 'AI Optimizes',
            description: 'Our intelligent algorithm creates an optimized, conflict-free schedule tailored to your needs.',
            gradient: 'linear-gradient(135deg, #8b5cf6, #a855f7)'
        },
        {
            number: '03',
            title: 'Edit & Export',
            description: 'Fine-tune any cell inline, then download as PDF or PNG and share with your institution.',
            gradient: 'linear-gradient(135deg, #10b981, #059669)'
        }
    ];

    const stats = [
        { value: '1000+', label: 'Institutions' },
        { value: '50K+', label: 'Timetables Generated' },
        { value: '99%', label: 'Conflict-Free' },
        { value: '< 30s', label: 'Generation Time' }
    ];

    return (
        <div className="landing-page">
            {/* Navigation */}
            <nav className="landing-nav">
                <div className="nav-inner">
                    <div className="logo">
                        <div className="logo-icon-wrap">
                            <Calendar size={20} className="logo-icon" />
                        </div>
                        <span className="logo-text">SmartSchedule</span>
                    </div>
                    <div className="nav-actions">
                        {user ? (
                            <>
                                <span className="user-greeting">Hi, {user.name}!</span>
                                <button onClick={onDashboard} className="btn btn-primary btn-sm">
                                    Dashboard
                                </button>
                            </>
                        ) : (
                            <>
                                <button onClick={onLogin} className="btn btn-ghost btn-sm">
                                    Sign In
                                </button>
                                <button onClick={onGetStarted} className="btn btn-primary btn-sm">
                                    Get Started
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-bg-orb orb-1"></div>
                <div className="hero-bg-orb orb-2"></div>
                <div className="hero-bg-orb orb-3"></div>
                <div className="hero-inner">
                    <div className="hero-content animate-fade-in">
                        <div className="hero-badge">
                            <Sparkles size={14} />
                            <span>AI-Powered Timetable Generator</span>
                        </div>
                        <h1 className="hero-title">
                            Generate Perfect
                            <span className="gradient-text"> College Timetables</span>
                            <br />in Minutes
                        </h1>
                        <p className="hero-subtitle">
                            Automate your academic scheduling with our intelligent timetable generator.
                            Create conflict-free schedules for multiple departments, semesters, and sections
                            with just a few clicks.
                        </p>
                        <div className="hero-cta">
                            <button onClick={onGetStarted} className="btn btn-hero-primary">
                                <Calendar size={20} />
                                Generate Timetable
                                <ArrowRight size={18} className="btn-arrow" />
                            </button>
                        </div>
                        <div className="hero-trust">
                            <div className="trust-avatars">
                                {['CS', 'ME', 'EE', 'CE'].map((d, i) => (
                                    <div key={d} className="trust-avatar" style={{ zIndex: 4 - i }}>
                                        {d}
                                    </div>
                                ))}
                            </div>
                            <span className="trust-text">Trusted by 1000+ institutions worldwide</span>
                        </div>
                    </div>

                    {/* Stats Row */}
                    <div className="hero-stats animate-fade-in">
                        {stats.map((stat) => (
                            <div key={stat.label} className="stat-card">
                                <div className="stat-value">{stat.value}</div>
                                <div className="stat-label">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="section-inner">
                    <div className="section-header">
                        <div className="section-badge">
                            <Zap size={14} />
                            <span>Powerful Features</span>
                        </div>
                        <h2 className="section-title">Everything You Need for<br />Perfect Academic Scheduling</h2>
                        <p className="section-subtitle">
                            A complete suite of tools designed to streamline your institution's scheduling workflow
                        </p>
                    </div>
                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div
                                key={feature.title}
                                className={`feature-card feature-card--${feature.color} animate-fade-in`}
                                style={{ animationDelay: `${index * 80}ms` }}
                            >
                                <div className={`feature-icon feature-icon--${feature.color}`}>
                                    {feature.icon}
                                </div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-description">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="how-it-works-section">
                <div className="section-inner">
                    <div className="section-header">
                        <div className="section-badge">
                            <BarChart3 size={14} />
                            <span>How It Works</span>
                        </div>
                        <h2 className="section-title">From Setup to Schedule<br />in 3 Simple Steps</h2>
                        <p className="section-subtitle">
                            Our streamlined workflow gets you from configuration to a complete timetable in under a minute
                        </p>
                    </div>
                    <div className="steps-grid">
                        {steps.map((step, index) => (
                            <div key={step.number} className="step-card animate-fade-in" style={{ animationDelay: `${index * 120}ms` }}>
                                <div className="step-number-wrap" style={{ background: step.gradient }}>
                                    <span className="step-number">{step.number}</span>
                                </div>
                                {index < steps.length - 1 && <div className="step-connector"></div>}
                                <h3 className="step-title">{step.title}</h3>
                                <p className="step-description">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="cta-bg-orb cta-orb-1"></div>
                <div className="cta-bg-orb cta-orb-2"></div>
                <div className="section-inner">
                    <div className="cta-content">
                        <div className="cta-badge">
                            <CheckCircle size={14} />
                            <span>Ready to Get Started?</span>
                        </div>
                        <h2 className="cta-title">Simplify Your Scheduling<br />Starting Today</h2>
                        <p className="cta-subtitle">
                            Join hundreds of educational institutions using SmartSchedule to save time,
                            reduce conflicts, and optimize their academic resources.
                        </p>
                        <div className="cta-actions">
                            <button onClick={onGetStarted} className="btn btn-cta-primary">
                                <Calendar size={20} />
                                Start Generating Now
                                <ArrowRight size={18} className="btn-arrow" />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="landing-footer">
                <div className="footer-inner">
                    <div className="footer-content">
                        <div className="footer-brand">
                            <div className="logo">
                                <div className="logo-icon-wrap logo-icon-wrap--dark">
                                    <Calendar size={18} className="logo-icon" />
                                </div>
                                <span className="logo-text logo-text--light">SmartSchedule</span>
                            </div>
                            <p className="footer-tagline">
                                AI-powered timetable generation for educational institutions worldwide.
                            </p>
                        </div>
                        <div className="footer-links">
                            <div className="footer-column">
                                <h4>Product</h4>
                                <a href="#">Features</a>
                                <a href="#">Pricing</a>
                                <a href="#">Changelog</a>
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
                        <p>Built with ❤️ for educators everywhere</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default LandingPage;
