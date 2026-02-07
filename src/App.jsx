import { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import ContentTypeSelector from './pages/ContentTypeSelector';
import TopicInput from './pages/TopicInput';
import Editor from './pages/Editor';
import AuthPage from './pages/AuthPage';
import './index.css';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [user, setUser] = useState(null);
  const [selectedContentType, setSelectedContentType] = useState(null);
  const [topic, setTopic] = useState('');
  const [currentDesign, setCurrentDesign] = useState(null);
  const [savedDesigns, setSavedDesigns] = useState([]);

  // Load user and designs from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedDesigns = localStorage.getItem('designs');
    
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    
    if (storedDesigns) {
      setSavedDesigns(JSON.parse(storedDesigns));
    }
  }, []);

  // Save designs to localStorage whenever they change
  useEffect(() => {
    if (savedDesigns.length > 0) {
      localStorage.setItem('designs', JSON.stringify(savedDesigns));
    }
  }, [savedDesigns]);

  const handleLogin = (email) => {
    const userData = { email, name: email.split('@')[0] };
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setCurrentPage('landing');
    setCurrentDesign(null);
    setSelectedContentType(null);
    setTopic('');
  };

  const startNewDesign = () => {
    setCurrentDesign(null);
    setSelectedContentType(null);
    setTopic('');
    setCurrentPage('contentType');
  };

  const handleContentTypeSelect = (type) => {
    setSelectedContentType(type);
    setCurrentPage('topic');
  };

  const handleTopicSubmit = (topicText) => {
    setTopic(topicText);
    generateDesign(topicText);
  };

  const generateDesign = (topicText) => {
    // Generate a new design with auto-generated sections
    const newDesign = {
      id: Date.now().toString(),
      name: `${selectedContentType.name} - ${topicText}`,
      contentType: selectedContentType,
      topic: topicText,
      createdAt: new Date().toISOString(),
      theme: {
        primaryColor: '#0ea5e9',
        secondaryColor: '#a855f7',
        backgroundColor: '#ffffff',
        textColor: '#171717',
        fontFamily: 'Inter'
      },
      layout: 'vertical',
      sections: generateSections(selectedContentType, topicText)
    };

    setCurrentDesign(newDesign);
    setCurrentPage('editor');
  };

  const generateSections = (contentType, topicText) => {
    // Auto-generate sections based on content type
    const baseSections = [
      {
        id: '1',
        type: 'title',
        content: topicText,
        style: {
          fontSize: '48px',
          fontWeight: '800',
          textAlign: 'center',
          color: '#171717',
          marginBottom: '20px'
        }
      },
      {
        id: '2',
        type: 'text',
        content: 'Introduction and overview of the topic',
        style: {
          fontSize: '18px',
          textAlign: 'center',
          color: '#525252',
          marginBottom: '40px'
        }
      }
    ];

    // Add content-type specific sections
    if (contentType.id === 'infographic') {
      baseSections.push(
        {
          id: '3',
          type: 'chart',
          chartType: 'bar',
          data: [65, 45, 80, 55],
          labels: ['Q1', 'Q2', 'Q3', 'Q4'],
          style: { marginBottom: '30px' }
        },
        {
          id: '4',
          type: 'text',
          content: 'Key insights and statistics',
          style: { fontSize: '16px', marginBottom: '20px' }
        },
        {
          id: '5',
          type: 'highlights',
          items: ['Point 1', 'Point 2', 'Point 3'],
          style: { marginBottom: '30px' }
        }
      );
    } else if (contentType.id === 'presentation') {
      baseSections.push(
        {
          id: '3',
          type: 'text',
          content: 'Main content section with detailed information',
          style: { fontSize: '20px', marginBottom: '30px' }
        },
        {
          id: '4',
          type: 'highlights',
          items: ['Key Point 1', 'Key Point 2', 'Key Point 3'],
          style: { marginBottom: '30px' }
        }
      );
    } else if (contentType.id === 'social') {
      baseSections.push(
        {
          id: '3',
          type: 'image',
          src: 'https://via.placeholder.com/800x600',
          style: { marginBottom: '20px', borderRadius: '12px' }
        },
        {
          id: '4',
          type: 'text',
          content: 'Engaging caption for social media',
          style: { fontSize: '16px', marginBottom: '20px' }
        }
      );
    } else {
      baseSections.push(
        {
          id: '3',
          type: 'text',
          content: 'Main content section',
          style: { fontSize: '18px', marginBottom: '30px' }
        },
        {
          id: '4',
          type: 'highlights',
          items: ['Feature 1', 'Feature 2', 'Feature 3'],
          style: { marginBottom: '30px' }
        }
      );
    }

    baseSections.push({
      id: String(baseSections.length + 1),
      type: 'text',
      content: 'Summary and conclusion',
      style: {
        fontSize: '16px',
        textAlign: 'center',
        color: '#525252'
      }
    });

    return baseSections;
  };

  const handleSaveDesign = (design) => {
    const existingIndex = savedDesigns.findIndex(d => d.id === design.id);
    
    if (existingIndex >= 0) {
      // Update existing design
      const updated = [...savedDesigns];
      updated[existingIndex] = { ...design, updatedAt: new Date().toISOString() };
      setSavedDesigns(updated);
    } else {
      // Add new design
      setSavedDesigns([...savedDesigns, design]);
    }
  };

  const handleDeleteDesign = (designId) => {
    setSavedDesigns(savedDesigns.filter(d => d.id !== designId));
    if (currentDesign?.id === designId) {
      setCurrentDesign(null);
      setCurrentPage('dashboard');
    }
  };

  const handleDuplicateDesign = (design) => {
    const duplicated = {
      ...design,
      id: Date.now().toString(),
      name: `${design.name} (Copy)`,
      createdAt: new Date().toISOString()
    };
    setSavedDesigns([...savedDesigns, duplicated]);
  };

  const handleEditDesign = (design) => {
    setCurrentDesign(design);
    setSelectedContentType(design.contentType);
    setTopic(design.topic);
    setCurrentPage('editor');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return (
          <LandingPage
            onGetStarted={() => user ? startNewDesign() : setCurrentPage('auth')}
            onLogin={() => setCurrentPage('auth')}
            onDashboard={() => user && setCurrentPage('dashboard')}
            user={user}
          />
        );
      
      case 'auth':
        return (
          <AuthPage
            onLogin={handleLogin}
            onBack={() => setCurrentPage('landing')}
          />
        );
      
      case 'dashboard':
        return (
          <Dashboard
            user={user}
            designs={savedDesigns}
            onNewDesign={startNewDesign}
            onEditDesign={handleEditDesign}
            onDeleteDesign={handleDeleteDesign}
            onDuplicateDesign={handleDuplicateDesign}
            onLogout={handleLogout}
          />
        );
      
      case 'contentType':
        return (
          <ContentTypeSelector
            onSelect={handleContentTypeSelect}
            onBack={() => user ? setCurrentPage('dashboard') : setCurrentPage('landing')}
          />
        );
      
      case 'topic':
        return (
          <TopicInput
            contentType={selectedContentType}
            onSubmit={handleTopicSubmit}
            onBack={() => setCurrentPage('contentType')}
          />
        );
      
      case 'editor':
        return (
          <Editor
            design={currentDesign}
            onSave={handleSaveDesign}
            onBack={() => user ? setCurrentPage('dashboard') : setCurrentPage('landing')}
            onUpdateDesign={setCurrentDesign}
          />
        );
      
      default:
        return <LandingPage onGetStarted={startNewDesign} />;
    }
  };

  return (
    <div className="app">
      {renderPage()}
    </div>
  );
}

export default App;
