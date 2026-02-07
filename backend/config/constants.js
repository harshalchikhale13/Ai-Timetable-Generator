/**
 * Configuration Constants for AI Timetable Generator
 */

module.exports = {
    // Server Configuration
    PORT: process.env.PORT || 5000,

    // Days of the week
    DAYS: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],

    // Default time slots
    DEFAULT_SLOT_DURATION: 60, // minutes
    DEFAULT_SLOTS_PER_DAY: 6,
    DEFAULT_START_TIME: '09:00',
    DEFAULT_END_TIME: '17:00',

    // Lunch break
    DEFAULT_LUNCH_SLOT: 4,
    DEFAULT_LUNCH_DURATION: 60,

    // Subject types
    SUBJECT_TYPES: {
        THEORY: 'theory',
        LAB: 'lab',
        PRACTICAL: 'practical'
    },

    // Room types
    ROOM_TYPES: {
        CLASSROOM: 'classroom',
        LAB: 'lab',
        WORKSHOP: 'workshop',
        SEMINAR_HALL: 'seminar_hall'
    },

    // CSP Algorithm Parameters
    CSP: {
        MAX_ITERATIONS: 10000,
        MAX_BACKTRACK_DEPTH: 100,
        ENABLE_FORWARD_CHECKING: true,
        ENABLE_DOMAIN_PRUNING: true,
        ENABLE_CONFLICT_GRAPH: true
    },

    // Hard Constraints (must be satisfied)
    HARD_CONSTRAINTS: {
        NO_TEACHER_CONFLICT: true,
        NO_ROOM_CONFLICT: true,
        TEACHER_AVAILABILITY: true,
        TEACHER_MAX_LOAD: true,
        CONTINUOUS_LAB_SLOTS: true,
        FIXED_LUNCH_BREAK: true,
        SUBJECT_WEEKLY_REQUIREMENTS: true
    },

    // Soft Constraints (optimize)
    SOFT_CONSTRAINTS: {
        EVEN_DISTRIBUTION: true,
        AVOID_BACK_TO_BACK_LABS: true,
        PREFER_MORNING_THEORY: true,
        PREFER_AFTERNOON_LABS: true
    },

    // Validation Rules
    VALIDATION: {
        MIN_TEACHER_NAME_LENGTH: 3,
        MAX_TEACHER_NAME_LENGTH: 100,
        MIN_SUBJECT_NAME_LENGTH: 2,
        MAX_SUBJECT_NAME_LENGTH: 100,
        MIN_SLOTS_PER_WEEK: 1,
        MAX_SLOTS_PER_WEEK: 10,
        MIN_TEACHER_LOAD: 1,
        MAX_TEACHER_LOAD: 40
    },

    // Error Messages
    ERRORS: {
        TEACHER_NOT_FOUND: 'Teacher not found',
        SUBJECT_NOT_FOUND: 'Subject not found',
        TIMETABLE_NOT_FOUND: 'Timetable not found',
        INVALID_INPUT: 'Invalid input data',
        CONSTRAINT_VIOLATION: 'Constraint violation detected',
        NO_SOLUTION_FOUND: 'No valid timetable solution found',
        TEACHER_CONFLICT: 'Teacher scheduling conflict detected',
        ROOM_CONFLICT: 'Room scheduling conflict detected'
    }
};
