const express = require('express');
const router = express.Router();
const JsonStore = require('../modules/storage/jsonStore');
const { VALIDATION, ERRORS, SUBJECT_TYPES } = require('../config/constants');

const subjectsStore = new JsonStore('subjects.json');

/**
 * GET /api/subjects
 * Get all subjects
 */
router.get('/', async (req, res) => {
    try {
        const subjects = await subjectsStore.readAll();
        res.json({
            success: true,
            count: subjects.length,
            data: subjects
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * GET /api/subjects/:id
 * Get subject by ID
 */
router.get('/:id', async (req, res) => {
    try {
        const subject = await subjectsStore.findById(req.params.id);

        if (!subject) {
            return res.status(404).json({
                success: false,
                error: ERRORS.SUBJECT_NOT_FOUND
            });
        }

        res.json({
            success: true,
            data: subject
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * POST /api/subjects
 * Create new subject
 */
router.post('/', async (req, res) => {
    try {
        const { name, code, type, department, semester, requiredSlotsPerWeek, preferredTeachers, requiresLab } = req.body;

        // Validation
        if (!name || name.length < VALIDATION.MIN_SUBJECT_NAME_LENGTH) {
            return res.status(400).json({
                success: false,
                error: 'Subject name is required and must be at least 2 characters'
            });
        }

        if (!type || !Object.values(SUBJECT_TYPES).includes(type)) {
            return res.status(400).json({
                success: false,
                error: `Subject type must be one of: ${Object.values(SUBJECT_TYPES).join(', ')}`
            });
        }

        if (!department) {
            return res.status(400).json({
                success: false,
                error: 'Department is required'
            });
        }

        if (!requiredSlotsPerWeek || requiredSlotsPerWeek < VALIDATION.MIN_SLOTS_PER_WEEK || requiredSlotsPerWeek > VALIDATION.MAX_SLOTS_PER_WEEK) {
            return res.status(400).json({
                success: false,
                error: `Required slots per week must be between ${VALIDATION.MIN_SLOTS_PER_WEEK} and ${VALIDATION.MAX_SLOTS_PER_WEEK}`
            });
        }

        // Create subject object
        const subject = {
            name: name.trim(),
            code: code ? code.trim() : '',
            type: type,
            department: department.trim(),
            semester: semester ? parseInt(semester) : null,
            requiredSlotsPerWeek: parseInt(requiredSlotsPerWeek),
            preferredTeachers: preferredTeachers || [],
            requiresLab: requiresLab || (type === SUBJECT_TYPES.LAB),
            createdAt: new Date().toISOString()
        };

        const createdSubject = await subjectsStore.create(subject);

        res.status(201).json({
            success: true,
            message: 'Subject created successfully',
            data: createdSubject
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * PUT /api/subjects/:id
 * Update subject
 */
router.put('/:id', async (req, res) => {
    try {
        const { name, code, type, department, semester, requiredSlotsPerWeek, preferredTeachers, requiresLab } = req.body;

        // Check if subject exists
        const existingSubject = await subjectsStore.findById(req.params.id);
        if (!existingSubject) {
            return res.status(404).json({
                success: false,
                error: ERRORS.SUBJECT_NOT_FOUND
            });
        }

        // Prepare updates
        const updates = {
            updatedAt: new Date().toISOString()
        };

        if (name) updates.name = name.trim();
        if (code !== undefined) updates.code = code.trim();
        if (type) updates.type = type;
        if (department) updates.department = department.trim();
        if (semester !== undefined) updates.semester = parseInt(semester);
        if (requiredSlotsPerWeek) updates.requiredSlotsPerWeek = parseInt(requiredSlotsPerWeek);
        if (preferredTeachers) updates.preferredTeachers = preferredTeachers;
        if (requiresLab !== undefined) updates.requiresLab = requiresLab;

        const updatedSubject = await subjectsStore.update(req.params.id, updates);

        res.json({
            success: true,
            message: 'Subject updated successfully',
            data: updatedSubject
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * DELETE /api/subjects/:id
 * Delete subject
 */
router.delete('/:id', async (req, res) => {
    try {
        await subjectsStore.delete(req.params.id);

        res.json({
            success: true,
            message: 'Subject deleted successfully'
        });
    } catch (error) {
        if (error.message.includes('not found')) {
            return res.status(404).json({
                success: false,
                error: ERRORS.SUBJECT_NOT_FOUND
            });
        }

        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * GET /api/subjects/department/:department
 * Get subjects by department
 */
router.get('/department/:department', async (req, res) => {
    try {
        const subjects = await subjectsStore.findBy({ department: req.params.department });

        res.json({
            success: true,
            count: subjects.length,
            data: subjects
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * GET /api/subjects/type/:type
 * Get subjects by type
 */
router.get('/type/:type', async (req, res) => {
    try {
        const subjects = await subjectsStore.findBy({ type: req.params.type });

        res.json({
            success: true,
            count: subjects.length,
            data: subjects
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

module.exports = router;
