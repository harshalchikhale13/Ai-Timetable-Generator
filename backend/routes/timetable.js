const express = require('express');
const router = express.Router();
const JsonStore = require('../modules/storage/jsonStore');

const timetablesStore = new JsonStore('timetables.json');

/**
 * GET /api/timetable
 * Get all timetables
 */
router.get('/', async (req, res) => {
    try {
        const timetables = await timetablesStore.readAll();
        res.json({
            success: true,
            count: timetables.length,
            data: timetables
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * GET /api/timetable/:id
 * Get timetable by ID
 */
router.get('/:id', async (req, res) => {
    try {
        const timetable = await timetablesStore.findById(req.params.id);

        if (!timetable) {
            return res.status(404).json({
                success: false,
                error: 'Timetable not found'
            });
        }

        res.json({
            success: true,
            data: timetable
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * POST /api/timetable/generate
 * Generate new timetable using CSP algorithm
 */
const CSPSolver = require('../modules/scheduler/cspSolver');
const teachersStore = new JsonStore('teachers.json');
const subjectsStore = new JsonStore('subjects.json');
const configStore = new JsonStore('config.json');

/**
 * POST /api/timetable/generate
 * Generate new timetable using CSP algorithm
 */
router.post('/generate', async (req, res) => {
    try {
        const { department, semester, sections, institutionData } = req.body;

        if (!department || !semester || !sections || sections.length === 0) {
            return res.status(400).json({ error: 'Missing required fields: department, semester, sections' });
        }

        console.log(`Generating timetable for ${department} - Sem ${semester} (${sections.join(', ')})`);

        // 1. Gather Data (Teachers, Subjects, Rooms)
        let teachers = [];
        let subjects = [];
        let rooms = [];

        if (institutionData) {
            // Use provided data (Frontend mode)
            teachers = institutionData.teachers || [];
            subjects = institutionData.subjects || [];
            rooms = institutionData.rooms || [];
        } else {
            // Use backend storage (Full-stack mode)
            teachers = await teachersStore.readAll();
            subjects = await subjectsStore.readAll();
            // Rooms might be in config or a new store. For now, try config or empty.
            const config = await configStore.readAll();
            rooms = (config[0] && config[0].rooms) || [];
        }

        // Filter by Department and Semester
        const deptSubjects = subjects.filter(s =>
            s.department === department &&
            (s.semester?.toString() === semester.toString() || !s.semester) // Handle if semester not strict
        );
        const deptTeachers = teachers.filter(t => t.department === department);
        const deptRooms = rooms; // Can be filtered by type preference later in DomainBuilder

        if (deptSubjects.length === 0) {
            return res.status(400).json({
                success: false,
                error: `No subjects found for ${department} Semester ${semester}`
            });
        }
        if (deptTeachers.length === 0) {
            return res.status(400).json({
                success: false,
                error: `No teachers found for ${department}`
            });
        }

        // 2. operational Config
        // Default: 9 AM to 4 PM (7 hours), 1 hour slots, 5 days
        const schedulerConfig = {
            days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            slotsPerDay: 7,
            lunchBreakSlot: 4
        };

        // 3. Prepare Lectures (Variables)
        // Convert subjects into individual lecture instances for each section
        let lectures = [];
        let lectureIdCounter = 1;

        sections.forEach(section => {
            deptSubjects.forEach(subject => {
                // Determine number of slots based on credits (default 3 if missing)
                const credits = parseInt(subject.credits) || 3;

                // Determine teacher:
                // If subject has preferred teacher (future), use it.
                // For now, random or round-robin from deptTeachers.
                // Simple heuristic: Hash subject name to pick a teacher index
                const teacherIndex = Math.abs(subject.name.split('').reduce((a, b) => a + b.charCodeAt(0), 0)) % deptTeachers.length;
                const assignedTeacher = deptTeachers[teacherIndex];

                for (let i = 0; i < credits; i++) {
                    lectures.push({
                        id: `L${lectureIdCounter++}`,
                        name: subject.name,
                        subjectId: subject.id,
                        teacherId: assignedTeacher.id,
                        section: section,
                        semester: semester,
                        department: department,
                        type: subject.type || 'Theory',
                        duration: 1
                    });
                }
            });
        });

        console.log(`Prepared ${lectures.length} lecture variables.`);

        // 4. Run CSP Solver
        const solver = new CSPSolver(lectures, deptTeachers, deptRooms, schedulerConfig);
        const schedule = solver.solve();

        if (!schedule) {
            return res.status(409).json({
                success: false,
                error: 'Could not generate a valid timetable. Conflict resolution failed. Try adding more rooms or teachers.'
            });
        }

        // 5. Construct Response Object
        const timetable = {
            id: Date.now().toString(),
            name: `${department} - Semester ${semester}`,
            department,
            semester,
            sections,
            createdAt: new Date().toISOString(),
            schedule: schedule
        };

        // 6. Save to Store
        await timetablesStore.create(timetable);

        res.json({
            success: true,
            message: 'Timetable generated successfully',
            data: timetable
        });

    } catch (error) {
        console.error("Timetable generation error:", error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * POST /api/timetable/regenerate-slot
 * Regenerate a single slot
 */
router.post('/regenerate-slot', async (req, res) => {
    try {
        const { timetableId, day, slot } = req.body;

        // TODO: Implement slot regeneration
        res.json({
            success: true,
            message: 'Slot regeneration - Coming soon',
            data: { timetableId, day, slot }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * DELETE /api/timetable/:id
 * Delete timetable
 */
router.delete('/:id', async (req, res) => {
    try {
        await timetablesStore.delete(req.params.id);

        res.json({
            success: true,
            message: 'Timetable deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

module.exports = router;
