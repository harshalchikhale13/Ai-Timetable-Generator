/**
 * Master Data Service
 * Loads permanent engineering master data from config/masterData.json
 * This is the single source of truth for subjects, rooms, labs, and departments.
 * NO teacher dependency.
 */

const masterData = require('../config/masterData.json');

// Flatten all subjects for a given department key
const DEPT_KEY_MAP = {
    'Computer Science': 'computer_science',
    'Electronics': 'electronics',
    'Mechanical': 'mechanical',
    'Civil': 'civil',
    'Electrical': 'electrical',
    'Information Technology': 'information_technology'
};

module.exports = {

    getDepartments() {
        return masterData.departments;
    },

    getAllSubjects() {
        return masterData.subjects;
    },

    /**
     * Get subjects for a specific department (common + dept-specific)
     */
    getSubjectsForDepartment(department) {
        const key = DEPT_KEY_MAP[department];
        const common = masterData.subjects.common || [];
        const deptSpecific = key ? (masterData.subjects[key] || []) : [];
        return [...common, ...deptSpecific];
    },

    /**
     * Get all rooms (classrooms only)
     */
    getRooms() {
        return masterData.rooms;
    },

    /**
     * Get all labs (lab + practical)
     */
    getLabs() {
        return masterData.labs;
    },

    /**
     * Get all venues (rooms + labs combined) — used by scheduler
     */
    getAllVenues() {
        return [
            ...masterData.rooms.map(r => ({ ...r })),
            ...masterData.labs.map(l => ({ ...l }))
        ];
    },

    /**
     * Get the right venue for a subject type
     */
    getVenueForType(type) {
        if (type === 'lab') {
            const labs = masterData.labs.filter(l => l.type === 'lab');
            return labs[Math.floor(Math.random() * labs.length)] || masterData.labs[0];
        }
        if (type === 'practical') {
            const plabs = masterData.labs.filter(l => l.type === 'practical');
            return plabs[Math.floor(Math.random() * plabs.length)] || masterData.labs[0];
        }
        // lecture → classroom
        const rooms = masterData.rooms;
        return rooms[Math.floor(Math.random() * rooms.length)];
    }
};
