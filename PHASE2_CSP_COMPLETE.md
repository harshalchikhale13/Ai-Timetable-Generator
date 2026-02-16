# 🧠 Phase 2 Complete: CSP Algorithm Implementation

## ✅ What's New

We have successfully implemented the core **Constraint Satisfaction Problem (CSP)** algorithm for timetable generation.

### **1. Scheduling Engine** (`backend/modules/scheduler/`)

-   **`conflictGraph.js`**:
    -   Builds a graph of lecture conflicts.
    -   Detects: Same Teacher, Same Room, Same Section conflicts.
    -   Used for advanced heuristics (Degree Heuristic).

-   **`domainBuilder.js`**:
    -   Generates valid time slots (Domains) for each lecture.
    -   Respects **Teacher Availability** (e.g., "Dr. Smith is busy on Mondays").
    -   Respects **Room Constraints** (e.g., "Lab subjects must be in Lab rooms").
    -   Respects **Lunch Breaks**.

-   **`constraintBuilder.js`**:
    -   Validates every step of the scheduling process.
    -   Enforces **Hard Constraints**: No double booking!
    -   Supports **Soft Constraints** for future optimization.

-   **`cspSolver.js`**:
    -   The brain of the operation.
    -   Uses **Backtracking Search** with **MRV (Minimum Remaining Values)** heuristic.
    -   Efficiently finds a valid schedule that satisfies all constraints.

### **2. Integration**

-   **Backend API** (`POST /api/timetable/generate`):
    -   Now uses the CSP Solver.
    -   Accepts `institutionData` (Teachers, Subjects, Rooms) directly from the frontend.
    -   Creating individual lecture variables based on subject credits.
    -   Saves generated timetables to `backend/storage/timetables.json`.

-   **Frontend** (`App.jsx`):
    -   Updated `handleGenerateTimetable` to call the Backend API.
    -   Automatically falls back to local generator if the backend is offline.
    -   Seamless experience for the user.

---

## 🚀 How It Works

1.  **User Input**: You define Teachers, Subjects, and Rooms in the Dashboard.
2.  **Request**: You click "Generate Timetable". The app sends this data to the backend.
3.  **Solver Start**:
    -   The backend converts "Math (3 credits)" into 3 separate lecture blocks.
    -   It assigns teachers (if not pre-assigned).
4.  **CSP Search**:
    -   The solver picks the hardest-to-schedule lecture first (MRV).
    -   It tries to find a valid time slot and room.
    -   It ensures no conflicts with existing schedules.
    -   If it gets stuck, it backtracks and tries a different path.
5.  **Result**: A conflict-free, optimized timetable is returned and displayed!

---

## 🧪 Testing

1.  **Ensure Backend is Running**:
    ```bash
    cd backend
    npm run dev
    ```
2.  **Go to Dashboard** -> **New Timetable**.
3.  **Generate**: The console logs in the backend will show the solver in action!

```
Generating timetable for Computer Science - Sem 1 (A, B)
Prepared 12 lecture variables.
Starting CSP Solver...
Initialized domains for 12 lectures.
Solution Found!
```

---

## ⚠️ Known Limitations (Phase 2)

-   **Teacher Assignment**: Currently random/round-robin if subject doesn't have a preferred teacher.
-   **Soft Constraints**: Optimization score is calculated but not fully utilized for "best" solution yet (finds "first valid" solution).

## ⏭️ Next Steps (Phase 3)

-   **AI Prompt Parser**: Implement the Python-bridge or Node.js NLP to parse natural language requirements.
-   **Advanced UI**: Drag-and-drop manual adjustments (Frontend).
