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
router.post('/generate', async (req, res) => {
    try {
        const constraints = req.body;

        // TODO: Implement CSP timetable generation
        // For now, return a placeholder response
        res.json({
            success: true,
            message: 'CSP timetable generation - Coming soon',
            data: {
                id: Date.now().toString(),
                constraints,
                status: 'pending'
            }
        });
    } catch (error) {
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
