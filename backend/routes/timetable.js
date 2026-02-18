const express = require('express');
const router = express.Router();
const JsonStore = require('../modules/storage/jsonStore');
const masterDataService = require('../services/masterDataService');
const generateTimetable = require('../services/timetableGenerator');

const timetablesStore = new JsonStore('timetables.json');

/**
 * GET /api/timetable
 * Get all saved timetables
 */
router.get('/', async (req, res) => {
    try {
        const timetables = await timetablesStore.readAll();
        res.json({ success: true, count: timetables.length, data: timetables });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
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
            return res.status(404).json({ success: false, error: 'Timetable not found' });
        }
        res.json({ success: true, data: timetable });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

/**
 * POST /api/timetable/generate
 * Generate new timetable using master data (no teachers)
 */
router.post('/generate', async (req, res) => {
    try {
        const {
            department,
            semester,
            sections,
            startTime,
            endTime,
            slotDuration,
            breaks,
            workingDays,
            institutionData
        } = req.body;

        if (!department || !semester || !sections || sections.length === 0) {
            return res.status(400).json({
                success: false,
                error: 'Missing required fields: department, semester, sections'
            });
        }

        console.log(`\n🗓  Generating timetable: ${department} | Sem ${semester} | Sections: ${sections.join(', ')}`);

        // Extract user-defined subjects and rooms from institutionData (if provided)
        const userSubjects = (institutionData?.subjects || []).filter(s => s.name);
        const userRooms = (institutionData?.rooms || []).filter(r => r.name);

        if (userSubjects.length > 0) {
            console.log(`  ✅ User has ${userSubjects.length} custom subject(s) — will use those`);
        } else {
            console.log(`  ℹ️  No user subjects — falling back to master data`);
        }
        if (userRooms.length > 0) {
            console.log(`  ✅ User has ${userRooms.length} custom room(s) — will use those`);
        } else {
            console.log(`  ℹ️  No user rooms — falling back to master data`);
        }

        // Build config for generator
        const config = {
            department,
            semester,
            sections,
            startTime: startTime || 540,
            endTime: endTime || 1020,
            slotDuration: slotDuration || 60,
            breaks: breaks || [{ startTime: '13:00', duration: 60, name: 'Lunch Break' }],
            workingDays: workingDays || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            userSubjects,
            userRooms
        };

        // Run generator
        const schedule = generateTimetable(config);

        // Build timetable document
        const timetable = {
            id: Date.now().toString(),
            name: `${department} — Semester ${semester}`,
            department,
            semester,
            sections,
            createdAt: new Date().toISOString(),
            schedule
        };

        // Persist
        await timetablesStore.create(timetable);

        console.log(`✅ Timetable generated and saved (id: ${timetable.id})`);

        res.json({
            success: true,
            message: 'Timetable generated successfully',
            data: timetable
        });

    } catch (error) {
        console.error('Timetable generation error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

/**
 * PUT /api/timetable/:id
 * Save edited timetable (after user edits cells)
 */
router.put('/:id', async (req, res) => {
    try {
        const { schedule, name } = req.body;
        const updated = await timetablesStore.update(req.params.id, {
            schedule,
            name,
            updatedAt: new Date().toISOString()
        });
        res.json({ success: true, data: updated });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

/**
 * DELETE /api/timetable/:id
 * Delete timetable
 */
router.delete('/:id', async (req, res) => {
    try {
        await timetablesStore.delete(req.params.id);
        res.json({ success: true, message: 'Timetable deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;
