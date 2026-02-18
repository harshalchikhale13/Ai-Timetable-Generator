import { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import TimetableGenerator from './pages/TimetableGenerator';
import TimetableView from './pages/TimetableView';
import AuthPage from './pages/AuthPage';
import AIPromptEnhancer from './components/AIPromptEnhancer';
import InstitutionSettings from './pages/InstitutionSettings';
import TopBar from './components/TopBar';
import './App.css';
import './index.css';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  // Navigation history stack — tracks visited pages for back button
  const [navHistory, setNavHistory] = useState(['landing']);
  const [user, setUser] = useState(null);
  const [timetables, setTimetables] = useState([]);
  const [currentTimetable, setCurrentTimetable] = useState(null);
  const [aiPromptConfig, setAiPromptConfig] = useState(null);
  const [institutionData, setInstitutionData] = useState({
    name: '',
    departments: ['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Electrical', 'Information Technology'],
    teachers: [],
    rooms: [],
    subjects: []
  });

  // Load data from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('timetable_user');
    const storedTimetables = localStorage.getItem('timetables');
    const storedInstitution = localStorage.getItem('institution_data');

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    if (storedTimetables) {
      setTimetables(JSON.parse(storedTimetables));
    }

    if (storedInstitution) {
      setInstitutionData(JSON.parse(storedInstitution));
    }
  }, []);

  // Save timetables to localStorage
  useEffect(() => {
    if (timetables.length > 0) {
      localStorage.setItem('timetables', JSON.stringify(timetables));
    }
  }, [timetables]);

  // Save institution data to localStorage
  useEffect(() => {
    if (institutionData.name) {
      localStorage.setItem('institution_data', JSON.stringify(institutionData));
    }
  }, [institutionData]);

  // ===== NAVIGATION HELPERS =====
  const navigate = (page) => {
    setCurrentPage(page);
    setNavHistory(prev => {
      // Don't duplicate consecutive same page
      if (prev[prev.length - 1] === page) return prev;
      return [...prev, page];
    });
  };

  const goBack = () => {
    setNavHistory(prev => {
      if (prev.length <= 1) return prev;
      const newHistory = prev.slice(0, -1);
      setCurrentPage(newHistory[newHistory.length - 1]);
      return newHistory;
    });
  };

  const goHome = () => {
    setCurrentPage('landing');
    setNavHistory(['landing']);
  };

  const handleLogin = (email, role = 'admin') => {
    const userData = {
      email,
      name: email.split('@')[0],
      role // admin, teacher, student
    };
    setUser(userData);
    localStorage.setItem('timetable_user', JSON.stringify(userData));
    navigate('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('timetable_user');
    goHome();
    setCurrentTimetable(null);
  };

  const startNewTimetable = () => {
    setCurrentTimetable(null);
    setAiPromptConfig(null);
    navigate('aiprompt');
  };

  const handleGenerateTimetable = async (config) => {
    try {
      // 1. Try Backend CSP Generator
      const response = await fetch('http://localhost:5000/api/timetable/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...config,
          institutionData // Pass stored teachers/subjects/rooms to backend
        }),
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success && result.data) {
          console.log("Generated via Backend CSP!");
          setCurrentTimetable(result.data);
          // Save to local storage for persistence
          const newTimetables = [...timetables, result.data];
          setTimetables(newTimetables);
          localStorage.setItem('timetables', JSON.stringify(newTimetables));
          setCurrentPage('view');
          return;
        }
      } else {
        console.warn("Backend generation failed, falling back to local...");
      }
    } catch (error) {
      console.error("Backend API error:", error);
      console.log("Falling back to local generator...");
    }

    // 2. Fallback to Local Generator (if backend fails)
    const newTimetable = generateTimetable(config);
    setCurrentTimetable(newTimetable);
    setCurrentPage('view');

    // Save locally
    const existingIndex = timetables.findIndex(t => t.id === newTimetable.id);
    if (existingIndex === -1) {
      const newTimetables = [...timetables, newTimetable];
      setTimetables(newTimetables);
      localStorage.setItem('timetables', JSON.stringify(newTimetables));
    }
  };

  const generateTimetable = (config) => {
    const {
      semester,
      department,
      sections,
      startTime,
      endTime,
      lunchBreak,
      workingDays
    } = config;

    // AI-based timetable generation algorithm
    const days = workingDays || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const timeSlots = generateTimeSlots(startTime, endTime, lunchBreak);

    const timetable = {
      id: Date.now().toString(),
      name: `${department} - ${semester} Semester`,
      semester,
      department,
      sections,
      createdAt: new Date().toISOString(),
      schedule: {}
    };

    // Generate schedule for each section
    sections.forEach(section => {
      timetable.schedule[section] = {};

      days.forEach(day => {
        timetable.schedule[section][day] = [];

        timeSlots.forEach(slot => {
          if (slot.isBreak) {
            timetable.schedule[section][day].push({
              time: slot.time,
              type: 'break',
              subject: 'Lunch Break',
              duration: slot.duration
            });
          } else {
            // Assign subjects intelligently
            const subject = assignSubject(department, semester, day, slot);
            timetable.schedule[section][day].push({
              time: slot.time,
              type: 'lecture',
              subject: subject.name,
              teacher: subject.teacher,
              room: subject.room,
              duration: slot.duration
            });
          }
        });
      });
    });

    return timetable;
  };

  const generateTimeSlots = (start, end, lunchBreak) => {
    const slots = [];
    const slotDuration = 60; // 60 minutes per slot

    let currentTime = start;

    while (currentTime < end) {
      // Check if it's lunch break time
      if (lunchBreak && currentTime === lunchBreak.start) {
        slots.push({
          time: formatTime(currentTime),
          isBreak: true,
          duration: lunchBreak.duration
        });
        currentTime += lunchBreak.duration;
      } else {
        slots.push({
          time: formatTime(currentTime),
          isBreak: false,
          duration: slotDuration
        });
        currentTime += slotDuration;
      }
    }

    return slots;
  };

  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;
    return `${displayHours}:${mins.toString().padStart(2, '0')} ${period}`;
  };

  const assignSubject = (department, semester, day, slot) => {
    // Use ONLY stored data from institutionData
    // Filter subjects by department
    const departmentSubjects = institutionData.subjects.filter(
      s => s.department === department
    );

    // Filter teachers by department
    const departmentTeachers = institutionData.teachers.filter(
      t => t.department === department
    );

    // Get all rooms
    const availableRooms = institutionData.rooms;

    // If no data exists, return a placeholder
    if (departmentSubjects.length === 0 || departmentTeachers.length === 0) {
      return {
        name: 'No Subject',
        teacher: 'No Teacher',
        room: 'No Room'
      };
    }

    // Randomly select a subject
    const randomSubjectIndex = Math.floor(Math.random() * departmentSubjects.length);
    const selectedSubject = departmentSubjects[randomSubjectIndex];

    // Randomly select a teacher
    const randomTeacherIndex = Math.floor(Math.random() * departmentTeachers.length);
    const selectedTeacher = departmentTeachers[randomTeacherIndex];

    // Select appropriate room based on subject type
    let selectedRoom;
    if (selectedSubject.type === 'Lab' || selectedSubject.type === 'Practical') {
      // Prefer Lab/Workshop rooms for lab subjects
      const labRooms = availableRooms.filter(r => r.type === 'Lab' || r.type === 'Workshop');
      if (labRooms.length > 0) {
        selectedRoom = labRooms[Math.floor(Math.random() * labRooms.length)];
      } else {
        selectedRoom = availableRooms.length > 0
          ? availableRooms[Math.floor(Math.random() * availableRooms.length)]
          : { name: 'No Room' };
      }
    } else {
      // Prefer Classroom/Seminar Hall for theory subjects
      const classrooms = availableRooms.filter(r => r.type === 'Classroom' || r.type === 'Seminar Hall');
      if (classrooms.length > 0) {
        selectedRoom = classrooms[Math.floor(Math.random() * classrooms.length)];
      } else {
        selectedRoom = availableRooms.length > 0
          ? availableRooms[Math.floor(Math.random() * availableRooms.length)]
          : { name: 'No Room' };
      }
    }

    return {
      name: selectedSubject.name,
      teacher: selectedTeacher.name,
      room: selectedRoom.name || 'No Room'
    };
  };

  const handleSaveTimetable = (timetable) => {
    const existingIndex = timetables.findIndex(t => t.id === timetable.id);

    if (existingIndex >= 0) {
      const updated = [...timetables];
      updated[existingIndex] = { ...timetable, updatedAt: new Date().toISOString() };
      setTimetables(updated);
    } else {
      setTimetables([...timetables, timetable]);
    }
  };

  const handleDeleteTimetable = (timetableId) => {
    setTimetables(timetables.filter(t => t.id !== timetableId));
    if (currentTimetable?.id === timetableId) {
      setCurrentTimetable(null);
      navigate('dashboard');
    }
  };

  const handleViewTimetable = (timetable) => {
    setCurrentTimetable(timetable);
    navigate('view');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        // Landing page has its own nav — no TopBar
        return (
          <LandingPage
            onGetStarted={() => user ? startNewTimetable() : navigate('auth')}
            onLogin={() => navigate('auth')}
            onDashboard={() => user && navigate('dashboard')}
            user={user}
          />
        );

      case 'auth':
        return (
          <AuthPage
            onLogin={handleLogin}
            onBack={goBack}
          />
        );

      case 'dashboard':
        return (
          <Dashboard
            user={user}
            timetables={timetables}
            onNewTimetable={startNewTimetable}
            onViewTimetable={handleViewTimetable}
            onDeleteTimetable={handleDeleteTimetable}
            onLogout={handleLogout}
            onSettings={() => navigate('settings')}
          />
        );

      case 'aiprompt':
        return (
          <AIPromptEnhancer
            config={aiPromptConfig || {
              department: 'Computer Science',
              semester: '1',
              sections: ['A', 'B']
            }}
            institutionData={institutionData}
            onEnhance={(enhanced) => {
              setAiPromptConfig(enhanced);
              navigate('generator');
            }}
            onSkip={() => navigate('generator')}
          />
        );

      case 'generator':
        return (
          <TimetableGenerator
            onGenerate={handleGenerateTimetable}
            onBack={goBack}
            institutionData={institutionData}
            onUpdateInstitution={setInstitutionData}
          />
        );

      case 'view':
        return (
          <TimetableView
            timetable={currentTimetable}
            onSave={handleSaveTimetable}
            onBack={goBack}
            onEdit={() => navigate('generator')}
          />
        );

      case 'settings':
        return (
          <InstitutionSettings
            institutionData={institutionData}
            onSave={(data) => {
              setInstitutionData(data);
              navigate('dashboard');
            }}
            onBack={goBack}
          />
        );

      default:
        return <LandingPage onGetStarted={startNewTimetable} />;
    }
  };

  // Pages that get the global TopBar (everything except landing)
  const showTopBar = currentPage !== 'landing';

  return (
    <div className="app">
      {showTopBar && (
        <TopBar
          currentPage={currentPage}
          history={navHistory}
          onBack={goBack}
          onHome={goHome}
          onDashboard={(page) => navigate(page || 'dashboard')}
          user={user}
          onLogout={handleLogout}
        />
      )}
      {renderPage()}
    </div>
  );
}

export default App;
