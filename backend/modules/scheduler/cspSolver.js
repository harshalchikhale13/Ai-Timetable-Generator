/**
 * CSP Solver for Timetable Generation
 * 
 * Implements a Backtracking Search algorithm with Forward Checking and MRV Heuristic.
 * 
 * Algorithm Steps:
 * 1. Initialize Domains for all variables (lectures).
 * 2. Select unassigned variable using MRV (Minimum Remaining Values) heuristic.
 * 3. Try assigning a value (Time Slot + Room) from its domain.
 * 4. Check consistency with current partial assignment (Constraints).
 * 5. Recursively solve for next variable.
 * 6. Backtrack if no valid assignment found.
 */

const DomainBuilder = require('./domainBuilder');
const ConstraintBuilder = require('./constraintBuilder');
const ConflictGraph = require('./conflictGraph');

class CSPSolver {
    constructor(lectures, teachers, rooms, config, customConstraints) {
        this.lectures = lectures;
        this.teachers = teachers;
        this.rooms = rooms;
        this.config = config;
        this.customConstraints = customConstraints || { hard: [], soft: [] };

        this.domainBuilder = new DomainBuilder(config, teachers, rooms);
        this.constraintBuilder = new ConstraintBuilder(config, this.customConstraints);

        // Map<lectureId, Array<Slot>>
        this.domains = new Map();

        // Map<lectureId, Assignment>
        this.assignment = new Map();
    }

    /**
     * Main Solve Function
     */
    solve() {
        console.log("Starting CSP Solver...");

        // 1. Initialize Domains
        this.initializeDomains();

        // 2. Start Backtracking
        if (this.backtrack()) {
            console.log("Solution Found!");
            return this.formatSolution();
        } else {
            console.log("No Solution Found.");
            return null;
        }
    }

    /**
     * Initialize Domains for all lectures
     */
    initializeDomains() {
        this.lectures.forEach(lecture => {
            const domain = this.domainBuilder.buildDomain(lecture);
            // Add randomness to shuffle domain order - simple randomization
            // Helps explore different solutions
            for (let i = domain.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [domain[i], domain[j]] = [domain[j], domain[i]];
            }
            this.domains.set(lecture.id, domain);
        });
        console.log(`Initialized domains for ${this.lectures.length} lectures.`);
    }

    /**
     * Backtracking Search Algorithm
     */
    backtrack() {
        // Base Case: All variables assigned?
        if (this.assignment.size === this.lectures.length) {
            return true;
        }

        // 1. Select Unassigned Variable (MRV Heuristic)
        const lectureId = this.selectUnassignedVariable();
        if (!lectureId) return false; // Should not happen if size check passes

        const lecture = this.lectures.find(l => l.id === lectureId);
        const domain = this.domains.get(lectureId);

        // 2. Order Domain Values (LCV - optional, using random shuffle for now)
        for (const slot of domain) {
            // Create proposed assignment object
            const proposedAssignment = {
                lectureId: lecture.id,
                ...slot, // day, period, roomId
                teacherId: lecture.teacherId,
                section: lecture.section,
                semester: lecture.semester,
                department: lecture.department,
                subjectName: lecture.name // Added for constraint checking
            };

            // 3. Check Consistency
            if (this.isConsistent(proposedAssignment)) {
                // Add to assignment
                this.assignment.set(lectureId, proposedAssignment);

                // 4. Recurse
                if (this.backtrack()) {
                    return true;
                }

                // 5. Backtrack (Remove assignment)
                this.assignment.delete(lectureId);
            }
        }

        return false; // No valid value found in domain
    }

    /**
     * Select Unassigned Variable using MRV (Minimum Remaining Values)
     * Picks the variable with the fewest legal values left in its domain.
     */
    selectUnassignedVariable() {
        let selectedId = null;
        let minSize = Infinity;

        this.lectures.forEach(lecture => {
            if (!this.assignment.has(lecture.id)) {
                const domainSize = this.domains.get(lecture.id).length;
                if (domainSize < minSize) {
                    minSize = domainSize;
                    selectedId = lecture.id;
                }
            }
        });

        return selectedId;
    }

    /**
     * Check Consistency of an assignment
     */
    isConsistent(proposedAssignment) {
        // Convert Map values to Array for iteration
        const currentAssignments = Array.from(this.assignment.values());

        // Use ConstraintBuilder to validate
        return this.constraintBuilder.isValid(proposedAssignment, currentAssignments);
    }

    /**
     * Format the solution into a standard timetable structure
     */
    formatSolution() {
        const timetable = {};

        // Group by Section -> Day -> List or Slot Map
        // Output format: { "Section A": { "Monday": [ { time: "9:00", subject: "Math", ... } ] } }

        this.assignment.forEach((assign, lectureId) => {
            const lecture = this.lectures.find(l => l.id === lectureId);
            const sectionKey = assign.section; // e.g., "A"

            if (!timetable[sectionKey]) timetable[sectionKey] = {};
            if (!timetable[sectionKey][assign.day]) timetable[sectionKey][assign.day] = [];

            // Find Room Name
            const room = this.rooms.find(r => r.id === assign.roomId);

            // Generate Time String (e.g., Period 1 -> 9:00 AM)
            // Assuming 9:00 AM start, 1 hour slots
            const startHour = 9 + (assign.period - 1);
            const timeStr = `${startHour > 12 ? startHour - 12 : startHour}:00 ${startHour >= 12 ? 'PM' : 'AM'}`;

            timetable[sectionKey][assign.day].push({
                subject: lecture.name,
                teacher: this.teachers.find(t => t.id === lecture.teacherId)?.name || 'Unknown',
                room: room ? room.name : 'Unknown',
                time: timeStr,
                type: lecture.type,
                period: assign.period
            });
        });

        // Sort by time within each day
        Object.keys(timetable).forEach(section => {
            Object.keys(timetable[section]).forEach(day => {
                timetable[section][day].sort((a, b) => a.period - b.period);
            });
        });

        return timetable;
    }
}

module.exports = CSPSolver;
