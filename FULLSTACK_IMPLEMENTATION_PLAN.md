# 🚀 Full-Stack AI Timetable Generator - Implementation Plan

## 📋 Project Overview

**Name:** AI-Based College Timetable Generator  
**Architecture:** Full-Stack (React Frontend + Node.js Backend)  
**Algorithm:** Constraint Satisfaction Problem (CSP) with Backtracking & Forward Checking  
**AI Role:** Prompt parsing and constraint extraction only  
**Storage:** JSON files (no database)

---

## 🎯 Core Requirements Summary

### ✅ Must-Have Features

1. **Backend (Node.js - Port 5000)**
   - Express server
   - JSON file storage
   - RESTful APIs
   - CSP scheduling algorithm
   - AI prompt parser (isolated)

2. **Storage (JSON Files)**
   - `/storage/teachers.json`
   - `/storage/subjects.json`
   - `/storage/timetables.json`
   - `/storage/charts.json`
   - `/storage/config.json` (for renameable section titles)

3. **Teacher & Subject Management**
   - CRUD APIs for teachers
   - CRUD APIs for subjects
   - Data loaded from JSON only
   - No manual teacher entry in prompts

4. **CSP Scheduling Algorithm**
   - Constraint Satisfaction Problem
   - Backtracking search
   - Forward checking
   - Domain pruning
   - Conflict graph for pre-detection

5. **AI Layer (Isolated)**
   - Prompt parsing only
   - Extract constraints from natural language
   - Map to existing teachers/subjects
   - No direct scheduling involvement

6. **Frontend (React - Port 3000)**
   - Chat-style prompt input
   - Form-based generation
   - Renameable "Teachers & Subjects" section
   - Timetable grid with drag-and-drop
   - Charts (workload, distribution, day-wise)

---

## 📁 Project Structure

```
newproject/
├── backend/                          # Node.js Backend (Port 5000)
│   ├── server.js                     # Express server entry
│   ├── config/
│   │   └── constants.js              # Configuration constants
│   ├── storage/                      # JSON storage
│   │   ├── teachers.json
│   │   ├── subjects.json
│   │   ├── timetables.json
│   │   ├── charts.json
│   │   └── config.json
│   ├── modules/
│   │   ├── ai/
│   │   │   └── promptParser.js       # AI prompt understanding
│   │   ├── scheduler/
│   │   │   ├── constraintBuilder.js  # Build constraints from input
│   │   │   ├── domainBuilder.js      # Build variable domains
│   │   │   ├── conflictGraph.js      # Conflict graph construction
│   │   │   └── cspSolver.js          # CSP backtracking solver
│   │   └── storage/
│   │       └── jsonStore.js          # JSON file operations
│   ├── routes/
│   │   ├── teachers.js               # Teacher CRUD routes
│   │   ├── subjects.js               # Subject CRUD routes
│   │   ├── timetable.js              # Timetable generation routes
│   │   ├── ai.js                     # AI prompt parsing routes
│   │   └── charts.js                 # Charts data routes
│   └── package.json
│
├── src/                              # React Frontend (Port 3000)
│   ├── components/
│   │   ├── PromptInput.jsx           # Chat-style prompt input
│   │   ├── FormGenerator.jsx         # Form-based generation
│   │   ├── TeacherSubjectManager.jsx # Renameable section for CRUD
│   │   ├── TimetableGrid.jsx         # Drag-and-drop grid
│   │   ├── TimetableCell.jsx         # Individual cell component
│   │   ├── Charts/
│   │   │   ├── WorkloadChart.jsx     # Teacher workload chart
│   │   │   ├── DistributionChart.jsx # Subject distribution
│   │   │   └── DayLoadChart.jsx      # Day-wise load
│   │   └── ...existing components
│   ├── pages/
│   │   ├── TimetableGenerator.jsx    # Main generation page
│   │   ├── TimetableView.jsx         # View with drag-drop
│   │   ├── ResourceManagement.jsx    # Teacher/Subject management
│   │   └── ...existing pages
│   ├── services/
│   │   ├── api.js                    # API client
│   │   └── ...existing services
│   └── ...existing files
│
└── ...existing config files
```

---

## 🔧 Backend Implementation Steps

### Phase 1: Setup & Storage (Day 1)

1. **Initialize Backend**
   ```bash
   cd backend
   npm init -y
   npm install express cors body-parser fs-extra
   ```

2. **Create JSON Storage Structure**
   - Create `/backend/storage/` directory
   - Initialize empty JSON files with schemas

3. **Create JSON Store Module**
   - `jsonStore.js` - CRUD operations for JSON files
   - Read, write, update, delete functions

### Phase 2: Teacher & Subject APIs (Day 1-2)

4. **Teacher Management**
   - POST `/api/teachers` - Add teacher
   - GET `/api/teachers` - List all teachers
   - PUT `/api/teachers/:id` - Update teacher
   - DELETE `/api/teachers/:id` - Delete teacher

5. **Subject Management**
   - POST `/api/subjects` - Add subject
   - GET `/api/subjects` - List all subjects
   - PUT `/api/subjects/:id` - Update subject
   - DELETE `/api/subjects/:id` - Delete subject

### Phase 3: CSP Algorithm (Day 2-4)

6. **Conflict Graph Module**
   - Build graph of lecture conflicts
   - Nodes = lecture instances
   - Edges = conflicts (same teacher/room/time)

7. **Domain Builder**
   - Create possible time slots for each lecture
   - Apply teacher availability constraints
   - Prune domains using conflict graph

8. **Constraint Builder**
   - Hard constraints (teacher conflicts, room conflicts, etc.)
   - Soft constraints (even distribution, preferences)

9. **CSP Solver**
   - Backtracking search algorithm
   - Forward checking
   - Domain pruning
   - Constraint propagation

### Phase 4: AI Layer (Day 4-5)

10. **Prompt Parser**
    - Extract scheduling intent from natural language
    - Parse constraints (days, slots, lunch, labs, etc.)
    - Map to existing teachers/subjects from JSON
    - Return structured constraint object

11. **AI API Endpoint**
    - POST `/api/ai/parse-prompt`
    - Input: natural language prompt
    - Output: structured constraints

### Phase 5: Timetable Generation (Day 5-6)

12. **Timetable Generation Pipeline**
    ```
    Prompt/Form Input
         ↓
    AI Parser (if prompt) / Direct Constraints (if form)
         ↓
    Load Teachers & Subjects from JSON
         ↓
    Build Conflict Graph
         ↓
    Build Domains
         ↓
    Build Constraints
         ↓
    CSP Solver (Backtracking + Forward Checking)
         ↓
    Generated Timetable
         ↓
    Save to timetables.json
    ```

13. **Timetable APIs**
    - POST `/api/timetable/generate` - Generate new timetable
    - POST `/api/timetable/regenerate-slot` - Regenerate single slot
    - GET `/api/timetable/:id` - Get timetable by ID

### Phase 6: Charts & Analytics (Day 6-7)

14. **Charts Module**
    - Calculate teacher workload
    - Calculate subject distribution
    - Calculate day-wise load

15. **Charts API**
    - GET `/api/charts/:timetableId` - Get all charts for timetable

---

## 🎨 Frontend Implementation Steps

### Phase 7: API Integration (Day 7-8)

16. **API Client Service**
    - Create `services/api.js`
    - Axios/Fetch wrapper for backend calls
    - Error handling

17. **Teacher/Subject Management UI**
    - Create `ResourceManagement.jsx`
    - Renameable section title (stored in config.json)
    - CRUD forms for teachers
    - CRUD forms for subjects
    - List view with edit/delete

### Phase 8: Prompt & Form Input (Day 8-9)

18. **Prompt Input Component**
    - Chat-style interface
    - Send to `/api/ai/parse-prompt`
    - Display parsed constraints
    - Confirm and generate

19. **Form-based Generator**
    - Form fields: days, slots, lunch time, etc.
    - Direct constraint building
    - No AI parsing needed

### Phase 9: Timetable Display (Day 9-10)

20. **Timetable Grid Component**
    - Days as columns
    - Time slots as rows
    - Colored subject blocks
    - Teacher names in cells
    - Room information

21. **Drag-and-Drop Editing**
    - React DnD or similar library
    - Drag cells to swap
    - Validate constraints on drop
    - Call `/api/timetable/regenerate-slot` if needed

### Phase 10: Charts & Visualization (Day 10-11)

22. **Chart Components**
    - Teacher workload bar chart
    - Subject distribution pie chart
    - Day-wise load line chart
    - Use Chart.js or Recharts

---

## 📊 Data Models

### Teacher Model
```json
{
  "id": "T001",
  "name": "Dr. Sarah Johnson",
  "department": "Computer Science",
  "specialization": "AI/ML",
  "availableDays": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  "availableSlots": [
    { "day": "Monday", "start": "09:00", "end": "17:00" }
  ],
  "maxLoadPerWeek": 20
}
```

### Subject Model
```json
{
  "id": "S001",
  "name": "Data Structures",
  "code": "CS201",
  "type": "theory",
  "department": "Computer Science",
  "semester": 3,
  "requiredSlotsPerWeek": 4,
  "preferredTeachers": ["T001", "T002"],
  "requiresLab": false
}
```

### Timetable Model
```json
{
  "id": "TT001",
  "name": "CSE 1st Year - Semester 1",
  "department": "Computer Science",
  "semester": 1,
  "sections": ["A", "B"],
  "days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  "slotsPerDay": 6,
  "lunchBreak": { "slot": 4, "duration": 60 },
  "schedule": {
    "A": {
      "Monday": [
        {
          "slot": 1,
          "time": "09:00-10:00",
          "subject": "S001",
          "teacher": "T001",
          "room": "R201",
          "type": "theory"
        }
      ]
    }
  },
  "createdAt": "2026-02-07T22:00:00Z",
  "generatedBy": "prompt"
}
```

---

## 🧠 CSP Algorithm Details

### Constraint Satisfaction Problem (CSP)

**Variables:** Each lecture instance (subject, section, day, slot)

**Domains:** Possible time slots for each lecture

**Constraints:**

#### Hard Constraints (Must Satisfy)
1. Teacher cannot be in two places at once
2. Teacher must be within availability
3. Teacher must not exceed max load per week
4. Room cannot be double-booked
5. Labs must be in continuous slots
6. Lunch break must be fixed
7. Subject weekly slot requirements must be met

#### Soft Constraints (Optimize)
1. Distribute subjects evenly across days
2. Avoid back-to-back labs
3. Prefer morning slots for theory
4. Prefer afternoon slots for labs

### Backtracking Algorithm

```
function backtrack(assignment):
    if assignment is complete:
        return assignment
    
    var = select_unassigned_variable(assignment)
    
    for value in order_domain_values(var):
        if is_consistent(var, value, assignment):
            assignment[var] = value
            
            # Forward checking
            inferences = forward_check(var, value, assignment)
            
            if inferences != failure:
                result = backtrack(assignment)
                if result != failure:
                    return result
            
            # Backtrack
            remove(var, assignment)
            restore_domains(inferences)
    
    return failure
```

### Conflict Graph

```
Graph G = (V, E)
V = set of all lecture instances
E = { (u, v) | u and v conflict }

Conflict conditions:
- Same teacher at same time
- Same room at same time
- Same section at same time
```

---

## 🔐 Hard Constraints Implementation

```javascript
// Example constraint checks
function checkTeacherConflict(lecture1, lecture2) {
  return lecture1.teacher === lecture2.teacher &&
         lecture1.day === lecture2.day &&
         lecture1.slot === lecture2.slot;
}

function checkTeacherAvailability(lecture, teacher) {
  const dayAvailable = teacher.availableDays.includes(lecture.day);
  const slotAvailable = isSlotInRange(
    lecture.slot,
    teacher.availableSlots[lecture.day]
  );
  return dayAvailable && slotAvailable;
}

function checkTeacherLoad(teacher, assignments) {
  const totalLoad = assignments
    .filter(a => a.teacher === teacher.id)
    .reduce((sum, a) => sum + a.duration, 0);
  return totalLoad <= teacher.maxLoadPerWeek;
}
```

---

## 📡 API Endpoints Summary

### Teachers
- `POST /api/teachers` - Create teacher
- `GET /api/teachers` - List all teachers
- `GET /api/teachers/:id` - Get teacher by ID
- `PUT /api/teachers/:id` - Update teacher
- `DELETE /api/teachers/:id` - Delete teacher

### Subjects
- `POST /api/subjects` - Create subject
- `GET /api/subjects` - List all subjects
- `GET /api/subjects/:id` - Get subject by ID
- `PUT /api/subjects/:id` - Update subject
- `DELETE /api/subjects/:id` - Delete subject

### AI
- `POST /api/ai/parse-prompt` - Parse natural language prompt

### Timetable
- `POST /api/timetable/generate` - Generate timetable (from prompt or form)
- `POST /api/timetable/regenerate-slot` - Regenerate single slot
- `GET /api/timetable/:id` - Get timetable by ID
- `GET /api/timetables` - List all timetables
- `DELETE /api/timetable/:id` - Delete timetable

### Charts
- `GET /api/charts/:timetableId` - Get all charts for timetable

### Config
- `GET /api/config` - Get configuration (section names, etc.)
- `PUT /api/config` - Update configuration

---

## 🎯 Implementation Timeline

### Week 1
- **Day 1-2:** Backend setup, JSON storage, Teacher/Subject APIs
- **Day 3-4:** CSP algorithm (conflict graph, domain builder, constraints)
- **Day 4-5:** CSP solver (backtracking, forward checking)
- **Day 5-6:** AI prompt parser, timetable generation pipeline
- **Day 6-7:** Charts module, testing

### Week 2
- **Day 8-9:** Frontend API integration, Resource management UI
- **Day 9-10:** Prompt input, form generator, timetable grid
- **Day 10-11:** Drag-and-drop, slot regeneration, charts
- **Day 11-12:** Testing, bug fixes, documentation
- **Day 13-14:** Polish, optimization, deployment

---

## ✅ Success Criteria

1. ✅ Backend runs on port 5000
2. ✅ Frontend runs on port 3000
3. ✅ All data stored in JSON files
4. ✅ Teacher/Subject CRUD working
5. ✅ CSP algorithm generates valid timetables
6. ✅ AI prompt parsing works correctly
7. ✅ Conflict graph prevents invalid assignments
8. ✅ Drag-and-drop editing functional
9. ✅ Charts display correctly
10. ✅ Renameable section titles work
11. ✅ No teacher/room conflicts in generated timetables
12. ✅ All hard constraints satisfied
13. ✅ Documentation complete

---

## 📚 Documentation Requirements

### Must Document:
1. **Algorithm Used:**
   - "Constraint Satisfaction Problem (CSP) with backtracking and forward checking"
   - "Conflict graph for pre-detection of incompatible lecture pairs"
   - "AI used only for prompt parsing, not scheduling"

2. **Architecture:**
   - Clear separation of AI, data management, and scheduling
   - Data flow diagrams
   - API documentation

3. **Setup Instructions:**
   - How to run backend
   - How to run frontend
   - How to configure

---

## 🚀 Next Steps

1. **Create backend directory structure**
2. **Initialize Node.js project**
3. **Create JSON storage files**
4. **Implement jsonStore module**
5. **Create Teacher/Subject APIs**
6. **Implement CSP algorithm modules**
7. **Create AI prompt parser**
8. **Build timetable generation pipeline**
9. **Update frontend to use backend APIs**
10. **Add drag-and-drop functionality**
11. **Implement charts**
12. **Test and deploy**

---

**Ready to start implementation!** 🎉

This is a comprehensive full-stack project that will take approximately 2 weeks to complete.

Shall I begin with Phase 1: Backend Setup & Storage?
