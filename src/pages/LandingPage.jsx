import { Sparkles, Zap, Layout, Share2, Download, Palette } from 'lucide-react';
import './LandingPage.css';

function LandingPage({ onGetStarted, onLogin, onDashboard, user }) {
    const features = [
        {
            icon: <Sparkles size={32} />,
            title: 'AI-Powered Generation',
            description: 'Create stunning designs in seconds with intelligent content generation'
        },
        {
            icon: <Layout size={32} />,
            title: 'Multiple Formats',
            description: 'Infographics, presentations, social posts, reports, and more'
        },
        {
            icon: <Palette size={32} />,
            title: 'Customizable Themes',
            description: 'Choose from beautiful color palettes and fonts to match your brand'
        },
        {
            icon: <Zap size={32} />,
            title: 'Drag & Drop Editor',
            description: 'Intuitive visual editor with real-time preview and editing'
        },
        {
            icon: <Download size={32} />,
            title: 'Export Anywhere',
            description: 'Download as PNG, PDF, or PPT - ready to share anywhere'
        },
        {
            icon: <Share2 size={32} />,
            title: 'Easy Sharing',
            description: 'Generate shareable links and collaborate with your team'
        }
    ];

    const contentTypes = [
        { name: 'Infographics', count: '1000+' },
        { name: 'Presentations', count: '800+' },
        { name: 'Social Posts', count: '1200+' },
        { name: 'Reports', count: '600+' },
        { name: 'Diagrams', count: '400+' },
        { name: 'Resumes', count: '300+' }
    ];

    return (
        <div className="landing-page">
            {/* Navigation */}
            <nav className="landing-nav">
                <div className="container">
                    <div className="nav-content">
                        <div className="logo">
                            <Sparkles size={28} className="logo-icon" />
                            <span className="logo-text">ContentGen</span>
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
                            <Zap size={16} />
                            <span>AI-Powered Design Platform</span>
                        </div>
                        <h1 className="hero-title">
                            Create Stunning
                            <span className="gradient-text"> Visual Content</span>
                            <br />
                            in Seconds
                        </h1>
                        <p className="hero-subtitle">
                            Transform your ideas into professional infographics, presentations, and social media content
                            with our intelligent design generator. No design skills required.
                        </p>
                        <div className="hero-cta">
                            <button onClick={onGetStarted} className="btn btn-primary btn-lg">
                                <Sparkles size={20} />
                                Generate Your Design
                            </button>
                            <button className="btn btn-outline btn-lg">
                                Watch Demo
                            </button>
                        </div>
                        <div className="hero-stats">
                            <div className="stat">
                                <div className="stat-value">50K+</div>
                                <div className="stat-label">Designs Created</div>
                            </div>
                            <div className="stat">
                                <div className="stat-value">10K+</div>
                                <div className="stat-label">Happy Users</div>
                            </div>
                            <div className="stat">
                                <div className="stat-value">4.9/5</div>
                                <div className="stat-label">User Rating</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Types Section */}
            <section className="content-types-section">
                <div className="container">
                    <h2 className="section-title">Create Any Type of Content</h2>
                    <p className="section-subtitle">
                        From infographics to presentations, we've got you covered
                    </p>
                    <div className="content-types-grid">
                        {contentTypes.map((type, index) => (
                            <div
                                key={type.name}
                                className="content-type-card animate-scale-in"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="content-type-count">{type.count}</div>
                                <div className="content-type-name">{type.name}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <h2 className="section-title">Everything You Need to Create</h2>
                    <p className="section-subtitle">
                        Powerful features to bring your ideas to life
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

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2 className="cta-title">Ready to Create Something Amazing?</h2>
                        <p className="cta-subtitle">
                            Join thousands of creators who trust ContentGen for their visual content needs
                        </p>
                        <button onClick={onGetStarted} className="btn btn-primary btn-lg">
                            <Sparkles size={20} />
                            Start Creating Now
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
                                <Sparkles size={24} className="logo-icon" />
                                <span className="logo-text">ContentGen</span>
                            </div>
                            <p className="footer-tagline">
                                Create stunning visual content in seconds
                            </p>
                        </div>
                        <div className="footer-links">
                            <div className="footer-column">
                                <h4>Product</h4>
                                <a href="#">Features</a>
                                <a href="#">Pricing</a>
                                <a href="#">Templates</a>
                            </div>
                            <div className="footer-column">
                                <h4>Company</h4>
                                <a href="#">About</a>
                                <a href="#">Blog</a>
                                <a href="#">Careers</a>
                            </div>
                            <div className="footer-column">
                                <h4>Support</h4>
                                <a href="#">Help Center</a>
                                <a href="#">Contact</a>
                                <a href="#">Privacy</a>
                            </div>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2026 ContentGen. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default LandingPage;
