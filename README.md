# ContentGen - Universal Content & Infographic Generator

A modern, responsive web application for creating stunning visual content including infographics, presentations, social media posts, reports, diagrams, resumes, and posters.

## 🌟 Features

### Core Functionality
- **AI-Powered Content Generation**: Automatically generate structured layouts based on content type and topic
- **Multiple Content Types**: Support for 8+ content formats including infographics, presentations, social posts, reports, diagrams, resumes, posters, and custom designs
- **Visual Editor**: Intuitive drag-and-drop interface with real-time editing
- **Theme Customization**: Full control over colors, fonts, and styling
- **Export Options**: Download designs as PNG, PDF, or PPT
- **Shareable Links**: Generate public links to share your designs
- **User Dashboard**: Manage, edit, duplicate, and delete your designs

### User Experience
- **Clean Landing Page**: Professional SaaS-style homepage with features showcase
- **Step-Based Flow**: Guided creation process (Choose Type → Enter Topic → Generate → Edit)
- **Email Authentication**: Simple login system with localStorage persistence
- **Responsive Design**: Fully optimized for tablet and desktop devices
- **Smooth Animations**: Professional transitions and micro-interactions

### Editor Features
- **Left Sidebar - Elements**: Add text, titles, images, charts, highlights, and shapes
- **Center Canvas**: Live preview with editable sections
- **Right Sidebar - Properties**: Fine-tune selected elements (font size, alignment, colors, spacing)
- **Section Management**: Reorder, duplicate, and delete content blocks
- **Theme Controls**: Customize color palette and typography
- **Layout Options**: Multiple layout modes (vertical, horizontal, grid, slide-based)

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
newproject/
├── src/
│   ├── pages/
│   │   ├── LandingPage.jsx       # Homepage with hero and features
│   │   ├── LandingPage.css
│   │   ├── AuthPage.jsx          # Email authentication
│   │   ├── AuthPage.css
│   │   ├── Dashboard.jsx         # User's design management
│   │   ├── Dashboard.css
│   │   ├── ContentTypeSelector.jsx  # Choose content format
│   │   ├── ContentTypeSelector.css
│   │   ├── TopicInput.jsx        # Enter topic/prompt
│   │   ├── TopicInput.css
│   │   ├── Editor.jsx            # Visual design editor
│   │   └── Editor.css
│   ├── App.jsx                   # Main app with routing & state
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Global design system
├── index.html
├── package.json
└── vite.config.js
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue gradient (#0ea5e9 to #0284c7)
- **Secondary**: Purple gradient (#a855f7 to #9333ea)
- **Neutral**: Grayscale from 50 to 900
- **Semantic**: Success, Warning, Error, Info colors

### Typography
- **Display Font**: Outfit (headings, logos)
- **Body Font**: Inter (paragraphs, UI)
- **Sizes**: Responsive scale from 0.875rem to 3.5rem

### Components
- Buttons (Primary, Secondary, Outline, Ghost)
- Cards (Standard, Interactive, Hover effects)
- Inputs (Text, Textarea, Select, Color picker)
- Animations (Fade in, Slide in, Scale in)

## 🔧 Technology Stack

### Frontend
- **React 18**: Component-based UI
- **Vite**: Fast build tool and dev server
- **Lucide React**: Modern icon library
- **HTML2Canvas**: Canvas rendering for export
- **jsPDF**: PDF generation
- **@hello-pangea/dnd**: Drag and drop (ready for integration)

### Styling
- **Vanilla CSS**: Custom design system with CSS variables
- **CSS Grid & Flexbox**: Responsive layouts
- **CSS Animations**: Smooth transitions and effects

### State Management
- **React Hooks**: useState, useEffect, useRef
- **LocalStorage**: Persist user data and designs

## 📖 User Flow

1. **Landing Page**
   - View features and content types
   - Click "Generate Your Design" or "Sign In"

2. **Authentication**
   - Enter email address
   - Automatic login (demo mode)

3. **Dashboard**
   - View all saved designs
   - Search and filter designs
   - Toggle grid/list view
   - Create new design or edit existing

4. **Content Type Selection**
   - Choose from 8 content types
   - Each type has unique auto-generation logic

5. **Topic Input**
   - Enter topic or prompt
   - View suggestions for inspiration
   - Generate design structure

6. **Visual Editor**
   - **Left Panel**: Add elements and customize theme
   - **Center Canvas**: Edit content inline
   - **Right Panel**: Adjust properties of selected elements
   - Save, export, or share design

## 🎯 Key Features Detail

### Auto-Generation
When you generate a design, the system automatically creates:
- Title section with your topic
- Introduction text
- Content-specific sections (charts for infographics, slides for presentations, etc.)
- Highlights/key points
- Summary/conclusion

### Theme Customization
- **Primary Color**: Main brand color
- **Secondary Color**: Accent color
- **Background**: Canvas background
- **Text Color**: Default text color
- **Font Family**: Choose from 5+ fonts

### Section Types
- **Title**: Large heading text
- **Text**: Paragraph content
- **Image**: Visual media
- **Chart**: Simple bar charts with data
- **Highlights**: Bulleted key points
- **Shape**: Decorative elements

### Export Options
- **PNG**: High-resolution image (2x scale)
- **PDF**: Print-ready document
- **PPT**: PowerPoint presentation (coming soon)
- **Share Link**: Public URL (coming soon)

## 🔐 Data Persistence

All data is stored in browser localStorage:
- **User Info**: Email and name
- **Designs**: Complete design objects with sections, theme, and metadata
- **Auto-save**: Designs persist across sessions

## 🎨 Customization

### Adding New Content Types
Edit `ContentTypeSelector.jsx` to add new types:
```javascript
{
  id: 'newtype',
  name: 'New Type',
  description: 'Description here',
  icon: <IconComponent size={32} />,
  color: '#hexcolor'
}
```

### Adding New Section Types
Edit `Editor.jsx` to add new section renderers and controls.

### Modifying Theme
Edit `src/index.css` CSS variables to change the global design system.

## 🚀 Future Enhancements

- [ ] Real backend API integration
- [ ] User authentication with OAuth
- [ ] Cloud storage for designs
- [ ] Collaboration features
- [ ] Template library
- [ ] Advanced chart types
- [ ] Image upload functionality
- [ ] PowerPoint export
- [ ] Public sharing with custom URLs
- [ ] Design versioning
- [ ] Comments and feedback
- [ ] Team workspaces

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Responsive: 768px+ (tablet and desktop)

## 🤝 Contributing

This is a demonstration project showcasing modern React development practices, component architecture, and UI/UX design principles.

## 📄 License

MIT License - Feel free to use this project as a learning resource or starting point for your own content generation platform.

## 🎓 Learning Resources

This project demonstrates:
- React component architecture
- State management with hooks
- CSS design systems
- Responsive web design
- User authentication flows
- CRUD operations
- Export functionality
- Modern UI/UX patterns

---

**Built with ❤️ using React + Vite**
