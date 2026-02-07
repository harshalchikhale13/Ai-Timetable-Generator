const express = require('express');
const router = express.Router();
const JsonStore = require('../modules/storage/jsonStore');
const { VALIDATION, ERRORS } = require('../config/constants');

const teachersStore = new JsonStore('teachers.json');

/**
 * GET /api/teachers
 * Get all teachers
 */
router.get('/', async (req, res) => {
    try {
        const teachers = await teachersStore.readAll();
        res.json({
            success: true,
            count: teachers.length,
            data: teachers
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * GET /api/teachers/:id
 * Get teacher by ID
 */
router.get('/:id', async (req, res) => {
    try {
        const teacher = await teachersStore.findById(req.params.id);

        if (!teacher) {
            return res.status(404).json({
                success: false,
                error: ERRORS.TEACHER_NOT_FOUND
            });
        }

        res.json({
            success: true,
            data: teacher
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * POST /api/teachers
 * Create new teacher
 */
router.post('/', async (req, res) => {
    try {
        const { name, department, specialization, availableDays, availableSlots, maxLoadPerWeek } = req.body;

        // Validation
        if (!name || name.length < VALIDATION.MIN_TEACHER_NAME_LENGTH) {
            return res.status(400).json({
                success: false,
                error: 'Teacher name is required and must be at least 3 characters'
            });
        }

        if (!department) {
            return res.status(400).json({
                success: false,
                error: 'Department is required'
            });
        }

        if (!availableDays || !Array.isArray(availableDays) || availableDays.length === 0) {
            return res.status(400).json({
                success: false,
                error: 'Available days are required'
            });
        }

        if (!maxLoadPerWeek || maxLoadPerWeek < VALIDATION.MIN_TEACHER_LOAD || maxLoadPerWeek > VALIDATION.MAX_TEACHER_LOAD) {
            return res.status(400).json({
                success: false,
                error: `Max load per week must be between ${VALIDATION.MIN_TEACHER_LOAD} and ${VALIDATION.MAX_TEACHER_LOAD}`
            });
        }

        // Create teacher object
        const teacher = {
            name: name.trim(),
            department: department.trim(),
            specialization: specialization ? specialization.trim() : '',
            availableDays: availableDays,
            availableSlots: availableSlots || [],
            maxLoadPerWeek: parseInt(maxLoadPerWeek),
            createdAt: new Date().toISOString()
        };

        const createdTeacher = await teachersStore.create(teacher);

        res.status(201).json({
            success: true,
            message: 'Teacher created successfully',
            data: createdTeacher
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * PUT /api/teachers/:id
 * Update teacher
 */
router.put('/:id', async (req, res) => {
    try {
        const { name, department, specialization, availableDays, availableSlots, maxLoadPerWeek } = req.body;

        // Check if teacher exists
        const existingTeacher = await teachersStore.findById(req.params.id);
        if (!existingTeacher) {
            return res.status(404).json({
                success: false,
                error: ERRORS.TEACHER_NOT_FOUND
            });
        }

        // Prepare updates
        const updates = {
            updatedAt: new Date().toISOString()
        };

        if (name) updates.name = name.trim();
        if (department) updates.department = department.trim();
        if (specialization !== undefined) updates.specialization = specialization.trim();
        if (availableDays) updates.availableDays = availableDays;
        if (availableSlots) updates.availableSlots = availableSlots;
        if (maxLoadPerWeek) updates.maxLoadPerWeek = parseInt(maxLoadPerWeek);

        const updatedTeacher = await teachersStore.update(req.params.id, updates);

        res.json({
            success: true,
            message: 'Teacher updated successfully',
            data: updatedTeacher
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * DELETE /api/teachers/:id
 * Delete teacher
 */
router.delete('/:id', async (req, res) => {
    try {
        await teachersStore.delete(req.params.id);

        res.json({
            success: true,
            message: 'Teacher deleted successfully'
        });
    } catch (error) {
        if (error.message.includes('not found')) {
            return res.status(404).json({
                success: false,
                error: ERRORS.TEACHER_NOT_FOUND
            });
        }

        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * GET /api/teachers/department/:department
 * Get teachers by department
 */
router.get('/department/:department', async (req, res) => {
    try {
        const teachers = await teachersStore.findBy({ department: req.params.department });

        res.json({
            success: true,
            count: teachers.length,
            data: teachers
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

module.exports = router;
