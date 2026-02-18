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
    if (Object.keys(institutionData).length > 0) {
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
    const newTimetable = await generateTimetable(config);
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

  const generateTimetable = async (config) => {
    // Try to fetch master data from backend for subjects/rooms
    let masterSubjects = [];
    let masterRooms = [];
    try {
      const mdRes = await fetch('http://localhost:5000/api/master-data');
      if (mdRes.ok) {
        const md = await mdRes.json();
        const deptKey = {
          'Computer Science': 'computer_science',
          'Electronics': 'electronics',
          'Mechanical': 'mechanical',
          'Civil': 'civil',
          'Electrical': 'electrical',
          'Information Technology': 'information_technology'
        }[config.department] || 'computer_science';
        const common = md.data?.subjects?.common || [];
        const deptSpecific = md.data?.subjects?.[deptKey] || [];
        masterSubjects = [...common, ...deptSpecific].filter(s => s.type === 'lecture');
        masterRooms = [...(md.data?.rooms || []), ...(md.data?.labs || [])];
      }
    } catch (e) { /* use fallback subjects */ }

    const {
      semester, department, sections,
      startTime = 540, endTime = 1020, slotDuration = 60,
      workingDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      allBreaks, lunchBreak
    } = config;

    // Support both allBreaks (new) and lunchBreak (legacy)
    const breaks = allBreaks && allBreaks.length > 0
      ? allBreaks
      : lunchBreak
        ? [{ name: 'Lunch Break', startTime: formatTime(lunchBreak.start), duration: lunchBreak.duration }]
        : [{ name: 'Lunch Break', startTime: '13:00', duration: 60 }];

    const days = workingDays;
    const timeSlots = generateTimeSlots(startTime, endTime, slotDuration, breaks);

    const timetable = {
      id: Date.now().toString(),
      name: `${department} — Semester ${semester}`,
      semester, department, sections,
      createdAt: new Date().toISOString(),
      schedule: {}
    };

    // Subjects to use — master data preferred, fallback to hardcoded
    const subjectPool = masterSubjects.length > 0 ? masterSubjects : [
      { name: 'Mathematics', type: 'lecture' },
      { name: 'Data Structures', type: 'lecture' },
      { name: 'Operating Systems', type: 'lecture' },
      { name: 'Computer Networks', type: 'lecture' },
      { name: 'Software Engineering', type: 'lecture' },
      { name: 'Database Management', type: 'lecture' },
    ];

    const classroomPool = masterRooms.filter(r => r.type === 'classroom');
    const labPool = masterRooms.filter(r => r.type === 'lab' || r.type === 'practical');
    const allRooms = masterRooms.length > 0 ? masterRooms : [
      { name: 'Room 101', type: 'classroom' },
      { name: 'Room 102', type: 'classroom' },
      { name: 'Room 103', type: 'classroom' },
    ];

    sections.forEach(section => {
      timetable.schedule[section] = {};
      let subIdx = 0;

      days.forEach(day => {
        timetable.schedule[section][day] = [];
        const usedSubjectsToday = new Set();

        timeSlots.forEach(slot => {
          if (slot.isBreak) {
            timetable.schedule[section][day].push({
              time: slot.time,
              type: 'break',
              subject: slot.breakName || 'Break',
              room: '—',
              duration: slot.duration
            });
          } else {
            // Pick subject (avoid repeating same subject in same day)
            let sub = subjectPool[subIdx % subjectPool.length];
            let attempts = 0;
            while (usedSubjectsToday.has(sub.name) && attempts < subjectPool.length) {
              subIdx++;
              sub = subjectPool[subIdx % subjectPool.length];
              attempts++;
            }
            usedSubjectsToday.add(sub.name);

            // Pick room by type
            const isLab = sub.type === 'lab' || sub.type === 'practical';
            const roomList = isLab && labPool.length > 0 ? labPool
              : classroomPool.length > 0 ? classroomPool : allRooms;
            const room = roomList[subIdx % roomList.length];

            timetable.schedule[section][day].push({
              time: slot.time,
              type: sub.type || 'lecture',
              subject: sub.name,
              room: room?.name || 'Room 101',
              duration: slot.duration
            });
            subIdx++;
          }
        });
      });
    });

    return timetable;
  };

  const generateTimeSlots = (startMinutes, endMinutes, slotDuration, breaks) => {
    const slots = [];

    // Build sorted break windows: [{ startMin, endMin, name, duration }]
    const breakWindows = (breaks || []).map(b => {
      const [h, m] = (b.startTime || '13:00').split(':');
      const startMin = parseInt(h) * 60 + parseInt(m);
      const dur = parseInt(b.duration) || 60;
      return { startMin, endMin: startMin + dur, name: b.name || 'Break', duration: dur };
    }).sort((a, b) => a.startMin - b.startMin);

    const getBreakAt = (min) => breakWindows.find(b => min >= b.startMin && min < b.endMin);
    const getBreakBetween = (prev, next) => breakWindows.find(b => b.startMin > prev && b.startMin < next);

    const emittedBreaks = new Set();
    let current = startMinutes || 540;
    const end = endMinutes || 1020;
    const duration = slotDuration || 60;

    while (current < end) {
      // 1. Inside a break window?
      const activeBreak = getBreakAt(current);
      if (activeBreak && !emittedBreaks.has(activeBreak.startMin)) {
        slots.push({ time: minutesToTimeStr(activeBreak.startMin), isBreak: true, breakName: activeBreak.name, duration: activeBreak.duration });
        emittedBreaks.add(activeBreak.startMin);
        current = activeBreak.endMin;
        continue;
      }
      if (activeBreak) { current = activeBreak.endMin; continue; }

      // 2. Would next slot skip over a break?
      const skippedBreak = getBreakBetween(current, current + duration);
      if (skippedBreak && !emittedBreaks.has(skippedBreak.startMin)) {
        slots.push({ time: minutesToTimeStr(current), isBreak: false, duration: skippedBreak.startMin - current });
        slots.push({ time: minutesToTimeStr(skippedBreak.startMin), isBreak: true, breakName: skippedBreak.name, duration: skippedBreak.duration });
        emittedBreaks.add(skippedBreak.startMin);
        current = skippedBreak.endMin;
        continue;
      }

      // 3. Normal teaching slot
      slots.push({ time: minutesToTimeStr(current), isBreak: false, duration });
      current += duration;
    }

    // Catch any breaks not yet emitted (within range)
    for (const brk of breakWindows) {
      if (!emittedBreaks.has(brk.startMin) && brk.startMin < end) {
        slots.push({ time: minutesToTimeStr(brk.startMin), isBreak: true, breakName: brk.name, duration: brk.duration });
      }
    }

    // Sort by time
    slots.sort((a, b) => {
      const [ah, am] = a.time.split(':').map(Number);
      const [bh, bm] = b.time.split(':').map(Number);
      return (ah * 60 + am) - (bh * 60 + bm);
    });

    return slots;
  };


  const minutesToTimeStr = (minutes) => {
    const h = Math.floor(minutes / 60).toString().padStart(2, '0');
    const m = (minutes % 60).toString().padStart(2, '0');
    return `${h}:${m}`;
  };

  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;
    return `${displayHours}:${mins.toString().padStart(2, '0')} ${period}`;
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
