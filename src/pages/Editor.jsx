import { useState, useRef } from 'react';
import {
    ArrowLeft, Save, Download, Share2, Type, Image as ImageIcon,
    BarChart3, Star, Square, Palette, AlignLeft, AlignCenter,
    AlignRight, Plus, Trash2, Copy, ChevronUp, ChevronDown, Settings
} from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import './Editor.css';

function Editor({ design, onSave, onBack, onUpdateDesign }) {
    const [currentDesign, setCurrentDesign] = useState(design);
    const [selectedSection, setSelectedSection] = useState(null);
    const [activeTab, setActiveTab] = useState('elements');
    const [showExportMenu, setShowExportMenu] = useState(false);
    const canvasRef = useRef(null);

    const updateDesign = (updates) => {
        const updated = { ...currentDesign, ...updates };
        setCurrentDesign(updated);
        onUpdateDesign(updated);
    };

    const updateSection = (sectionId, updates) => {
        const updatedSections = currentDesign.sections.map(section =>
            section.id === sectionId ? { ...section, ...updates } : section
        );
        updateDesign({ sections: updatedSections });
    };

    const updateSectionStyle = (sectionId, styleUpdates) => {
        const updatedSections = currentDesign.sections.map(section =>
            section.id === sectionId
                ? { ...section, style: { ...section.style, ...styleUpdates } }
                : section
        );
        updateDesign({ sections: updatedSections });
    };

    const addSection = (type) => {
        const newSection = {
            id: Date.now().toString(),
            type,
            content: type === 'text' ? 'New text content' : type === 'title' ? 'New Title' : '',
            style: {
                fontSize: type === 'title' ? '36px' : '16px',
                fontWeight: type === 'title' ? '700' : '400',
                textAlign: 'left',
                color: currentDesign.theme.textColor,
                marginBottom: '20px'
            }
        };

        if (type === 'chart') {
            newSection.chartType = 'bar';
            newSection.data = [30, 50, 40, 60];
            newSection.labels = ['A', 'B', 'C', 'D'];
        } else if (type === 'highlights') {
            newSection.items = ['Point 1', 'Point 2', 'Point 3'];
        } else if (type === 'image') {
            newSection.src = 'https://via.placeholder.com/800x400';
            newSection.style.borderRadius = '8px';
        }

        updateDesign({ sections: [...currentDesign.sections, newSection] });
    };

    const deleteSection = (sectionId) => {
        updateDesign({
            sections: currentDesign.sections.filter(s => s.id !== sectionId)
        });
        setSelectedSection(null);
    };

    const duplicateSection = (section) => {
        const duplicated = {
            ...section,
            id: Date.now().toString()
        };
        updateDesign({ sections: [...currentDesign.sections, duplicated] });
    };

    const moveSection = (sectionId, direction) => {
        const index = currentDesign.sections.findIndex(s => s.id === sectionId);
        if (
            (direction === 'up' && index === 0) ||
            (direction === 'down' && index === currentDesign.sections.length - 1)
        ) {
            return;
        }

        const newSections = [...currentDesign.sections];
        const newIndex = direction === 'up' ? index - 1 : index + 1;
        [newSections[index], newSections[newIndex]] = [newSections[newIndex], newSections[index]];
        updateDesign({ sections: newSections });
    };

    const handleSave = () => {
        onSave(currentDesign);
        alert('Design saved successfully!');
    };

    const exportAsPNG = async () => {
        if (canvasRef.current) {
            const canvas = await html2canvas(canvasRef.current, {
                backgroundColor: currentDesign.theme.backgroundColor,
                scale: 2
            });
            const link = document.createElement('a');
            link.download = `${currentDesign.name}.png`;
            link.href = canvas.toDataURL();
            link.click();
        }
    };

    const exportAsPDF = async () => {
        if (canvasRef.current) {
            const canvas = await html2canvas(canvasRef.current, {
                backgroundColor: currentDesign.theme.backgroundColor,
                scale: 2
            });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
                unit: 'px',
                format: [canvas.width, canvas.height]
            });
            pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
            pdf.save(`${currentDesign.name}.pdf`);
        }
    };

    const renderSection = (section) => {
        const isSelected = selectedSection?.id === section.id;

        switch (section.type) {
            case 'title':
            case 'text':
                return (
                    <div
                        className={`section-wrapper ${isSelected ? 'selected' : ''}`}
                        onClick={() => setSelectedSection(section)}
                        style={section.style}
                    >
                        <div
                            contentEditable
                            suppressContentEditableWarning
                            onBlur={(e) => updateSection(section.id, { content: e.target.textContent })}
                            style={{ outline: 'none' }}
                        >
                            {section.content}
                        </div>
                    </div>
                );

            case 'highlights':
                return (
                    <div
                        className={`section-wrapper ${isSelected ? 'selected' : ''}`}
                        onClick={() => setSelectedSection(section)}
                        style={section.style}
                    >
                        <ul className="highlights-list">
                            {section.items.map((item, index) => (
                                <li key={index} className="highlight-item">
                                    <Star size={20} className="highlight-icon" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                );

            case 'chart':
                return (
                    <div
                        className={`section-wrapper ${isSelected ? 'selected' : ''}`}
                        onClick={() => setSelectedSection(section)}
                        style={section.style}
                    >
                        <div className="simple-chart">
                            {section.data.map((value, index) => (
                                <div key={index} className="chart-bar">
                                    <div
                                        className="bar-fill"
                                        style={{
                                            height: `${value}%`,
                                            background: currentDesign.theme.primaryColor
                                        }}
                                    />
                                    <span className="bar-label">{section.labels[index]}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                );

            case 'image':
                return (
                    <div
                        className={`section-wrapper ${isSelected ? 'selected' : ''}`}
                        onClick={() => setSelectedSection(section)}
                        style={section.style}
                    >
                        <img src={section.src} alt="Content" style={{ width: '100%', borderRadius: section.style.borderRadius }} />
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="editor">
            {/* Header */}
            <header className="editor-header">
                <div className="header-left">
                    <button onClick={onBack} className="btn btn-ghost btn-sm">
                        <ArrowLeft size={18} />
                        Back
                    </button>
                    <div className="design-title">
                        <input
                            type="text"
                            value={currentDesign.name}
                            onChange={(e) => updateDesign({ name: e.target.value })}
                            className="title-input"
                        />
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
                                <button onClick={() => alert('PPT export coming soon!')}>
                                    <Download size={16} />
                                    Download as PPT
                                </button>
                                <button onClick={() => alert('Share link: ' + window.location.href)}>
                                    <Share2 size={16} />
                                    Get Shareable Link
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Main Editor */}
            <div className="editor-main">
                {/* Left Sidebar - Elements */}
                <aside className="editor-sidebar left-sidebar">
                    <div className="sidebar-tabs">
                        <button
                            className={`tab-btn ${activeTab === 'elements' ? 'active' : ''}`}
                            onClick={() => setActiveTab('elements')}
                        >
                            Elements
                        </button>
                        <button
                            className={`tab-btn ${activeTab === 'theme' ? 'active' : ''}`}
                            onClick={() => setActiveTab('theme')}
                        >
                            Theme
                        </button>
                    </div>

                    {activeTab === 'elements' && (
                        <div className="sidebar-content">
                            <h3>Add Elements</h3>
                            <div className="elements-grid">
                                <button onClick={() => addSection('title')} className="element-btn">
                                    <Type size={24} />
                                    <span>Title</span>
                                </button>
                                <button onClick={() => addSection('text')} className="element-btn">
                                    <AlignLeft size={24} />
                                    <span>Text</span>
                                </button>
                                <button onClick={() => addSection('image')} className="element-btn">
                                    <ImageIcon size={24} />
                                    <span>Image</span>
                                </button>
                                <button onClick={() => addSection('chart')} className="element-btn">
                                    <BarChart3 size={24} />
                                    <span>Chart</span>
                                </button>
                                <button onClick={() => addSection('highlights')} className="element-btn">
                                    <Star size={24} />
                                    <span>Highlights</span>
                                </button>
                                <button onClick={() => addSection('shape')} className="element-btn">
                                    <Square size={24} />
                                    <span>Shape</span>
                                </button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'theme' && (
                        <div className="sidebar-content">
                            <h3>Theme Settings</h3>
                            <div className="theme-controls">
                                <div className="control-group">
                                    <label className="label">Primary Color</label>
                                    <input
                                        type="color"
                                        value={currentDesign.theme.primaryColor}
                                        onChange={(e) => updateDesign({
                                            theme: { ...currentDesign.theme, primaryColor: e.target.value }
                                        })}
                                        className="color-input"
                                    />
                                </div>
                                <div className="control-group">
                                    <label className="label">Background</label>
                                    <input
                                        type="color"
                                        value={currentDesign.theme.backgroundColor}
                                        onChange={(e) => updateDesign({
                                            theme: { ...currentDesign.theme, backgroundColor: e.target.value }
                                        })}
                                        className="color-input"
                                    />
                                </div>
                                <div className="control-group">
                                    <label className="label">Text Color</label>
                                    <input
                                        type="color"
                                        value={currentDesign.theme.textColor}
                                        onChange={(e) => updateDesign({
                                            theme: { ...currentDesign.theme, textColor: e.target.value }
                                        })}
                                        className="color-input"
                                    />
                                </div>
                                <div className="control-group">
                                    <label className="label">Font Family</label>
                                    <select
                                        value={currentDesign.theme.fontFamily}
                                        onChange={(e) => updateDesign({
                                            theme: { ...currentDesign.theme, fontFamily: e.target.value }
                                        })}
                                        className="input select"
                                    >
                                        <option value="Inter">Inter</option>
                                        <option value="Outfit">Outfit</option>
                                        <option value="Arial">Arial</option>
                                        <option value="Georgia">Georgia</option>
                                        <option value="Times New Roman">Times New Roman</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}
                </aside>

                {/* Canvas */}
                <div className="editor-canvas">
                    <div
                        ref={canvasRef}
                        className="canvas-content"
                        style={{
                            backgroundColor: currentDesign.theme.backgroundColor,
                            fontFamily: currentDesign.theme.fontFamily,
                            padding: '3rem'
                        }}
                    >
                        {currentDesign.sections.map(section => (
                            <div key={section.id} className="canvas-section">
                                {renderSection(section)}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Sidebar - Properties */}
                <aside className="editor-sidebar right-sidebar">
                    <div className="sidebar-header">
                        <Settings size={20} />
                        <h3>Properties</h3>
                    </div>

                    {selectedSection ? (
                        <div className="sidebar-content">
                            <div className="section-actions">
                                <button
                                    onClick={() => moveSection(selectedSection.id, 'up')}
                                    className="btn btn-ghost btn-sm"
                                >
                                    <ChevronUp size={18} />
                                </button>
                                <button
                                    onClick={() => moveSection(selectedSection.id, 'down')}
                                    className="btn btn-ghost btn-sm"
                                >
                                    <ChevronDown size={18} />
                                </button>
                                <button
                                    onClick={() => duplicateSection(selectedSection)}
                                    className="btn btn-ghost btn-sm"
                                >
                                    <Copy size={18} />
                                </button>
                                <button
                                    onClick={() => deleteSection(selectedSection.id)}
                                    className="btn btn-ghost btn-sm"
                                    style={{ color: 'var(--error)' }}
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>

                            <div className="property-controls">
                                {(selectedSection.type === 'text' || selectedSection.type === 'title') && (
                                    <>
                                        <div className="control-group">
                                            <label className="label">Font Size</label>
                                            <input
                                                type="range"
                                                min="12"
                                                max="72"
                                                value={parseInt(selectedSection.style.fontSize)}
                                                onChange={(e) => updateSectionStyle(selectedSection.id, {
                                                    fontSize: `${e.target.value}px`
                                                })}
                                                className="range-input"
                                            />
                                            <span>{selectedSection.style.fontSize}</span>
                                        </div>

                                        <div className="control-group">
                                            <label className="label">Text Align</label>
                                            <div className="button-group">
                                                <button
                                                    className={selectedSection.style.textAlign === 'left' ? 'active' : ''}
                                                    onClick={() => updateSectionStyle(selectedSection.id, { textAlign: 'left' })}
                                                >
                                                    <AlignLeft size={18} />
                                                </button>
                                                <button
                                                    className={selectedSection.style.textAlign === 'center' ? 'active' : ''}
                                                    onClick={() => updateSectionStyle(selectedSection.id, { textAlign: 'center' })}
                                                >
                                                    <AlignCenter size={18} />
                                                </button>
                                                <button
                                                    className={selectedSection.style.textAlign === 'right' ? 'active' : ''}
                                                    onClick={() => updateSectionStyle(selectedSection.id, { textAlign: 'right' })}
                                                >
                                                    <AlignRight size={18} />
                                                </button>
                                            </div>
                                        </div>

                                        <div className="control-group">
                                            <label className="label">Color</label>
                                            <input
                                                type="color"
                                                value={selectedSection.style.color}
                                                onChange={(e) => updateSectionStyle(selectedSection.id, {
                                                    color: e.target.value
                                                })}
                                                className="color-input"
                                            />
                                        </div>
                                    </>
                                )}

                                <div className="control-group">
                                    <label className="label">Spacing (Bottom)</label>
                                    <input
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={parseInt(selectedSection.style.marginBottom || 20)}
                                        onChange={(e) => updateSectionStyle(selectedSection.id, {
                                            marginBottom: `${e.target.value}px`
                                        })}
                                        className="range-input"
                                    />
                                    <span>{selectedSection.style.marginBottom}</span>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="sidebar-content">
                            <p className="text-muted">Select an element to edit its properties</p>
                        </div>
                    )}
                </aside>
            </div>
        </div>
    );
}

export default Editor;
