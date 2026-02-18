# SmartSchedule - AI Timetable Generator

A modern, intelligent web application for generating conflict-free academic timetables for colleges and educational institutions.

## 🌟 Features

### Core Functionality
- **AI-Powered Generation**: Automatically generate optimized, conflict-free timetables
- **Multi-Department Support**: Create timetables for multiple departments simultaneously
- **Flexible Scheduling**: Customize time slots, breaks, and working days
- **Section Management**: Handle multiple sections per semester
- **Subject & Room Allocation**: Intelligent allocation of subjects and rooms
- **Master Data with User Overrides**: Uses permanent institution data but prioritizes user customizations
- **Conflict Detection**: Built-in algorithm to prevent scheduling conflicts

### User Experience
- **Clean Landing Page**: Professional SaaS-style homepage
- **Step-Based Flow**: Guided 3-step timetable generation process
- **Email Authentication**: Simple login system with localStorage persistence
- **Dashboard**: Manage all your timetables in one place
- **Responsive Design**: Fully optimized for tablet and desktop devices
- **Smooth Animations**: Professional transitions and micro-interactions

### Timetable Features
- **Visual Grid Display**: Color-coded timetable with clear layout
- **Section Selector**: Easy switching between different sections
- **Export Options**: Download as PNG or PDF
- **Print-Ready**: Optimized for printing and distribution
- **Shareable Links**: Generate public links to share timetables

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
│   │   ├── LandingPage.jsx          # Homepage with features
│   │   ├── LandingPage.css
│   │   ├── AuthPage.jsx             # Email authentication
│   │   ├── AuthPage.css
│   │   ├── Dashboard.jsx            # Timetable management
│   │   ├── Dashboard.css
│   │   ├── TimetableGenerator.jsx   # 3-step generation wizard
│   │   ├── TimetableGenerator.css
│   │   ├── TimetableView.jsx        # View & export timetables
│   │   └── TimetableView.css
│   ├── App.jsx                      # Main app with AI logic
│   ├── main.jsx                     # React entry point
│   └── index.css                    # Global design system
├── index.html
├── package.json
└── vite.config.js
```

## 🎯 User Flow

1. **Landing Page**
   - View features and benefits
   - Click "Generate Timetable"

2. **Authentication**
   - Enter email address
   - Automatic login

3. **Dashboard**
   - View all saved timetables
   - Search and filter
   - Create new or view existing

4. **Timetable Generation (3 Steps)**
   - **Step 1**: Enter department, semester, sections
   - **Step 2**: Configure timings and working days
   - **Step 3**: Review and generate

5. **View & Export**
   - Switch between sections
   - View color-coded schedule
   - Export as PNG/PDF
   - Share with students and faculty

## 🔧 Technology Stack

### Frontend
- **React 18**: Component-based UI
- **Vite**: Fast build tool and dev server
- **Lucide React**: Modern icon library
- **HTML2Canvas**: Canvas rendering for export
- **jsPDF**: PDF generation

### Styling
- **Vanilla CSS**: Custom design system with CSS variables
- **CSS Grid & Flexbox**: Responsive layouts
- **CSS Animations**: Smooth transitions

### State Management
- **React Hooks**: useState, useEffect, useRef
- **LocalStorage**: Persist user data and timetables

## 🎨 AI Generation Algorithm

The timetable generator uses an intelligent algorithm that:

1. **Analyzes Input**: Processes department, semester, sections, and time constraints
2. **Generates Time Slots**: Creates slots based on start/end times and breaks
3. **Retrieves Data**: Fetches permanent master data (subjects/rooms) or uses user-defined settings
4. **Assigns Subjects**: Intelligently distributes subjects across time slots
5. **Allocates Rooms**: Assigns appropriate rooms (labs, classrooms, etc.)
6. **Validates**: Ensures no scheduling conflicts exist

### Sample Generation

```javascript
// Input Configuration
{
  department: 'Computer Science',
  semester: '5',
  sections: ['A', 'B', 'C'],
  startTime: 540,  // 9:00 AM
  endTime: 1020,   // 5:00 PM
  lunchBreak: { start: 780, duration: 60 },
  workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
}

// Output: Complete timetable with subjects, teachers, and rooms
```

## 📊 Features Detail

### Department Support
- Computer Science
- Electronics
- Mechanical
- Civil
- Electrical
- Information Technology
- (Easily extensible to more departments)

### Subject Pool
Each department has a predefined subject pool with:
- Subject name
- Type (Lecture/Lab/Practical)
- Designated room type

### Time Management
- Customizable start and end times
- Flexible lunch break timing and duration
- Configurable slot duration (default: 60 minutes)
- Working days selection (Monday-Saturday)

### Export Formats
- **PNG**: High-resolution image (2x scale)
- **PDF**: Print-ready landscape document
- **Excel**: Coming soon
- **Share Link**: Coming soon

## 🎓 Perfect For

- **Colleges & Universities**: Manage multiple departments and semesters
- **Schools**: Create class schedules efficiently
- **Training Institutes**: Organize batch schedules
- **Coaching Centers**: Plan course timetables

## 💾 Data Persistence

All data is stored in browser localStorage:
- **User Info**: Email and name
- **Timetables**: Complete timetable objects with schedules
- **Institution Data**: Department and subject information
- **Auto-save**: Timetables persist across sessions

## 🚀 Future Enhancements

- [ ] Real backend API integration
- [ ] Room capacity constraints
- [ ] Subject credit hours
- [ ] Elective subject handling
- [ ] Conflict resolution suggestions
- [ ] Bulk timetable generation
- [ ] Excel import/export
- [ ] Email distribution
- [ ] Mobile app
- [ ] Advanced analytics
- [ ] Template library

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Responsive: 768px+ (tablet and desktop)

## 🎯 Key Advantages

1. **Time-Saving**: Generate timetables in minutes, not hours
2. **Conflict-Free**: AI ensures no overlapping classes
3. **Flexible**: Easily customize to your institution's needs
4. **Professional**: Clean, print-ready output
5. **Easy to Use**: Intuitive 3-step process
6. **No Installation**: Web-based, works in any browser

## 📖 Usage Example

### Creating a Timetable

1. **Login** with your email
2. Click **"New Timetable"**
3. **Step 1**: Select "Computer Science", "Semester 5", Add sections A, B, C
4. **Step 2**: Set timings (9 AM - 5 PM), Lunch break (1 PM, 60 mins)
5. **Step 3**: Review and click **"Generate"**
6. **View** the generated timetable
7. **Export** as PDF for distribution

## 🤝 Contributing

This is a demonstration project showcasing modern React development and AI-based scheduling algorithms.

## 📄 License

MIT License - Feel free to use this project for your educational institution.

## 🎓 Learning Resources

This project demonstrates:
- React component architecture
- State management with hooks
- Algorithm design (scheduling)
- CSS design systems
- Responsive web design
- User authentication flows
- CRUD operations
- Export functionality
- Modern UI/UX patterns

---

**Built with ❤️ for Educational Institutions**

*Simplifying academic scheduling with AI*
