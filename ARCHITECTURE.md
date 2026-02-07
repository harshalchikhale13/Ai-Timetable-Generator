# ContentGen - Technical Architecture

## 🏗️ System Architecture

### Application Type
**Single Page Application (SPA)** built with React and Vite

### Architecture Pattern
**Component-Based Architecture** with centralized state management

```
┌─────────────────────────────────────────────────────┐
│                   Browser (Client)                   │
├─────────────────────────────────────────────────────┤
│                                                       │
│  ┌──────────────────────────────────────────────┐  │
│  │              App.jsx (Root)                   │  │
│  │  - Routing Logic                              │  │
│  │  - Global State Management                    │  │
│  │  - User Authentication                        │  │
│  │  - Design CRUD Operations                     │  │
│  └──────────────────────────────────────────────┘  │
│                        │                             │
│         ┌──────────────┼──────────────┐             │
│         ▼              ▼              ▼             │
│  ┌──────────┐   ┌──────────┐   ┌──────────┐       │
│  │ Landing  │   │   Auth   │   │Dashboard │       │
│  │   Page   │   │   Page   │   │   Page   │       │
│  └──────────┘   └──────────┘   └──────────┘       │
│                                                       │
│         ┌──────────────┼──────────────┐             │
│         ▼              ▼              ▼             │
│  ┌──────────┐   ┌──────────┐   ┌──────────┐       │
│  │ Content  │   │  Topic   │   │  Editor  │       │
│  │ Selector │   │  Input   │   │   Page   │       │
│  └──────────┘   └──────────┘   └──────────┘       │
│                                                       │
├─────────────────────────────────────────────────────┤
│              LocalStorage (Persistence)              │
│  - User Data                                         │
│  - Design Objects                                    │
│  - Session State                                     │
└─────────────────────────────────────────────────────┘
```

## 📦 Component Hierarchy

### App.jsx (Root Component)
**Responsibilities:**
- Application routing/navigation
- Global state management
- User authentication state
- Design lifecycle management (create, read, update, delete)
- LocalStorage synchronization

**State:**
```javascript
{
  currentPage: string,           // Current route
  user: { email, name },         // Authenticated user
  selectedContentType: object,   // Chosen content type
  topic: string,                 // User's topic/prompt
  currentDesign: object,         // Active design being edited
  savedDesigns: array            // All user designs
}
```

### Page Components

#### 1. LandingPage.jsx
- **Purpose**: Marketing homepage
- **Features**: Hero section, features showcase, content types, CTA
- **Navigation**: → AuthPage or ContentTypeSelector
- **State**: None (stateless presentation)

#### 2. AuthPage.jsx
- **Purpose**: User authentication
- **Features**: Email login, social auth buttons
- **Navigation**: → Dashboard (on success)
- **State**: Local form state (email, loading)

#### 3. Dashboard.jsx
- **Purpose**: Design management hub
- **Features**: Design grid/list, search, CRUD operations
- **Navigation**: → ContentTypeSelector (new) or Editor (edit)
- **State**: Local UI state (viewMode, searchQuery, activeMenu)

#### 4. ContentTypeSelector.jsx
- **Purpose**: Choose design format
- **Features**: 8 content type cards with icons
- **Navigation**: → TopicInput
- **State**: Local selection state

#### 5. TopicInput.jsx
- **Purpose**: Capture user's topic/prompt
- **Features**: Text input, suggestions, generation trigger
- **Navigation**: → Editor
- **State**: Local form state (topic, isGenerating)

#### 6. Editor.jsx
- **Purpose**: Visual design editor
- **Features**: 
  - Left sidebar: Elements & theme controls
  - Center canvas: Live preview
  - Right sidebar: Properties panel
  - Export functionality
- **Navigation**: → Dashboard (back)
- **State**: Complex local state (currentDesign, selectedSection, activeTab)

## 🔄 Data Flow

### Design Creation Flow
```
User Input → Topic → Auto-Generation → Design Object → Editor → Save → LocalStorage
```

### Design Object Structure
```javascript
{
  id: string,                    // Unique identifier
  name: string,                  // Display name
  contentType: {                 // Type metadata
    id: string,
    name: string,
    icon: ReactElement,
    color: string
  },
  topic: string,                 // Original prompt
  createdAt: ISO8601,           // Creation timestamp
  updatedAt: ISO8601,           // Last update (optional)
  theme: {                       // Design theme
    primaryColor: string,
    secondaryColor: string,
    backgroundColor: string,
    textColor: string,
    fontFamily: string
  },
  layout: string,                // Layout mode
  sections: [                    // Content sections
    {
      id: string,
      type: string,              // title, text, image, chart, highlights
      content: any,              // Type-specific content
      style: object              // CSS-in-JS styles
    }
  ]
}
```

## 🎨 Styling Architecture

### Design System Approach
**CSS Variables + Utility Classes**

#### CSS Variables (index.css)
```css
:root {
  /* Color Palette */
  --primary-500: #0ea5e9;
  --secondary-500: #a855f7;
  --neutral-900: #171717;
  
  /* Spacing Scale */
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  
  /* Typography */
  --font-sans: 'Inter', sans-serif;
  --font-display: 'Outfit', sans-serif;
  
  /* Shadows, Radius, Transitions */
  ...
}
```

#### Component Styles
- Each page has dedicated CSS file
- BEM-like naming convention
- Scoped to component namespace
- Responsive breakpoints: 768px, 1024px

#### Utility Classes
- Layout: `.flex`, `.grid`, `.container`
- Typography: `.text-center`, `.text-primary`
- Spacing: `.gap-md`, `.gap-lg`
- Animations: `.animate-fade-in`, `.animate-scale-in`

## 🔌 External Dependencies

### Production Dependencies
```json
{
  "react": "^18.3.1",              // UI library
  "react-dom": "^18.3.1",          // DOM rendering
  "lucide-react": "^0.x.x",        // Icon library
  "html2canvas": "^1.x.x",         // Canvas rendering
  "jspdf": "^2.x.x",               // PDF generation
  "@hello-pangea/dnd": "^16.x.x"   // Drag and drop (future)
}
```

### Development Dependencies
```json
{
  "vite": "^7.3.1",                // Build tool
  "@vitejs/plugin-react": "^4.x",  // React plugin
  "eslint": "^9.x.x"               // Linting
}
```

## 💾 State Management

### Strategy: **Lifted State + Props Drilling**

#### Why This Approach?
- Simple application structure
- Clear data flow
- No external state library needed
- Easy to understand and maintain

#### State Locations

**Global State (App.jsx)**
- User authentication
- All designs
- Current design
- Navigation state

**Local State (Components)**
- Form inputs
- UI toggles
- Temporary selections
- Loading states

#### State Update Pattern
```javascript
// Parent (App.jsx) provides update functions
const updateDesign = (updates) => {
  const updated = { ...currentDesign, ...updates };
  setCurrentDesign(updated);
  onUpdateDesign(updated);
};

// Child (Editor.jsx) calls update
updateDesign({ name: 'New Name' });
```

## 🔐 Authentication & Persistence

### Authentication
**Simple Email-Based (Demo Mode)**
- No password required
- Email stored in localStorage
- Session persists across page reloads
- No backend validation

### Data Persistence
**Browser LocalStorage**

```javascript
// Save
localStorage.setItem('user', JSON.stringify(userData));
localStorage.setItem('designs', JSON.stringify(designsArray));

// Load
const user = JSON.parse(localStorage.getItem('user'));
const designs = JSON.parse(localStorage.getItem('designs'));
```

**Limitations:**
- 5-10MB storage limit
- Client-side only
- No sync across devices
- Cleared on browser data clear

## 📤 Export Functionality

### PNG Export
```javascript
html2canvas(canvasRef.current, {
  backgroundColor: design.theme.backgroundColor,
  scale: 2  // High resolution
})
.then(canvas => {
  const link = document.createElement('a');
  link.download = `${design.name}.png`;
  link.href = canvas.toDataURL();
  link.click();
});
```

### PDF Export
```javascript
const canvas = await html2canvas(canvasRef.current);
const imgData = canvas.toDataURL('image/png');
const pdf = new jsPDF({
  orientation: 'portrait',
  unit: 'px',
  format: [canvas.width, canvas.height]
});
pdf.addImage(imgData, 'PNG', 0, 0);
pdf.save(`${design.name}.pdf`);
```

## 🎯 Auto-Generation Logic

### Content Type → Sections Mapping

```javascript
const generateSections = (contentType, topic) => {
  const baseSections = [
    { type: 'title', content: topic },
    { type: 'text', content: 'Introduction...' }
  ];
  
  switch(contentType.id) {
    case 'infographic':
      return [...baseSections,
        { type: 'chart', data: [...], labels: [...] },
        { type: 'highlights', items: [...] }
      ];
    case 'presentation':
      return [...baseSections,
        { type: 'text', content: 'Main content...' },
        { type: 'highlights', items: [...] }
      ];
    // ... other types
  }
};
```

## 🔄 Component Lifecycle

### Editor Component Lifecycle
```
Mount
  ↓
Initialize State (from props.design)
  ↓
Render Canvas + Sidebars
  ↓
User Interactions
  ├─ Select Section → Update selectedSection
  ├─ Edit Content → Update section.content
  ├─ Change Style → Update section.style
  ├─ Add Section → Append to sections array
  ├─ Delete Section → Filter sections array
  └─ Change Theme → Update design.theme
  ↓
Save → Call onSave(currentDesign)
  ↓
Export → Generate PNG/PDF from canvas
```

## 🚀 Performance Considerations

### Optimization Strategies
1. **Component Memoization**: Use React.memo for expensive renders
2. **Lazy Loading**: Code-split pages with React.lazy
3. **Debouncing**: Debounce search and auto-save
4. **Virtual Scrolling**: For large design lists
5. **Image Optimization**: Compress images before upload

### Current Performance
- **Initial Load**: ~1-2s (Vite dev server)
- **Page Transitions**: <100ms (instant)
- **Export Generation**: 2-5s (depends on design complexity)
- **Auto-save**: Instant (localStorage)

## 🔮 Future Architecture Enhancements

### Backend Integration
```
Frontend (React) ←→ REST API ←→ Database
                 ←→ Auth Service
                 ←→ Storage Service
```

### Recommended Stack
- **Backend**: Node.js + Express or Next.js API routes
- **Database**: PostgreSQL or MongoDB
- **Auth**: Firebase Auth or Auth0
- **Storage**: AWS S3 or Cloudinary
- **Hosting**: Vercel or Netlify

### Scalability Improvements
1. **State Management**: Redux or Zustand for complex state
2. **Real-time Collaboration**: WebSockets or Firebase Realtime
3. **CDN**: Serve static assets from CDN
4. **Caching**: Redis for frequently accessed data
5. **Queue System**: Background job processing for exports

## 📊 Code Metrics

### Project Statistics
- **Total Components**: 6 pages + 1 root
- **Lines of Code**: ~1,500 (JSX) + ~1,200 (CSS)
- **File Count**: 15 source files
- **Bundle Size**: ~200KB (estimated production)

### Code Organization
```
Complexity Distribution:
- Simple (1-3): AuthPage, TopicInput
- Moderate (4-6): LandingPage, Dashboard, ContentTypeSelector
- Complex (7-10): App, Editor
```

## 🧪 Testing Strategy (Recommended)

### Unit Tests
- Component rendering
- State updates
- Event handlers
- Utility functions

### Integration Tests
- User flows (create → edit → save)
- Authentication flow
- Export functionality

### E2E Tests
- Complete user journey
- Cross-browser compatibility
- Responsive design validation

---

**Architecture designed for:**
- ✅ Rapid development
- ✅ Easy maintenance
- ✅ Clear code organization
- ✅ Scalable foundation
- ✅ Modern best practices
