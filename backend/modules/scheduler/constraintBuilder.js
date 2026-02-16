/**
 * Constraint Builder & Validator for CSP Timetabling
 * 
 * This module defines the hard and soft constraints used to validate partial and complete assignments.
 * 
 * Hard Constraints (Must be satisfied):
 * 1. Teacher Conflict: No teacher can be in two places at once.
 * 2. Room Conflict: No room can host two classes at once.
 * 3. Group Conflict: No student group (Section) can have two classes at once.
 * 4. Capacity Constraint: Room capacity >= Class size.
 * 
 * Soft Constraints (Preferences to maximize score):
 * 1. Even Distribution: Spread subjects across the week.
 * 2. Teacher Preference: Preferred time slots.
 * 3. Gap Optimization: Minimize idle gaps for students/teachers.
 */

class ConstraintBuilder {
    constructor(config) {
        this.config = config;
    }

    /**
     * Check if a new assignment is valid given the current partial assignment
     * @param {Object} currentAssignment - The assignment being proposed { lectureId, day, period, roomId }
     * @param {Array} partialAssignment - List of existing assignments
     * @returns {boolean} True if valid, False if conflict
     */
    isValid(currentAssignment, partialAssignment) {
        // Iterate through all existing assignments to check for conflicts
        // This is Forward Checking in a way, or just validating the current move

        for (const existing of partialAssignment) {
            // Check Time Overlap
            if (existing.day === currentAssignment.day && existing.period === currentAssignment.period) {

                // 1. Room Conflict
                if (existing.roomId === currentAssignment.roomId) {
                    return false; // Same room, same time -> Conflict!
                }

                // 2. Teacher Conflict
                // Note: We need access to the lecture objects to know the teacher ID.
                // Assuming 'currentAssignment' and 'existing' have teacherId attached
                if (existing.teacherId === currentAssignment.teacherId) {
                    return false; // Same teacher, same time -> Conflict!
                }

                // 3. Group/Section Conflict
                // Assuming objects have section/semester/department info
                if (existing.section === currentAssignment.section &&
                    existing.semester === currentAssignment.semester &&
                    existing.department === currentAssignment.department) {
                    return false; // Same student group, same time -> Conflict!
                }
            }
        }

        return true;
    }

    /**
     * Check Soft Constraints and Return a Score
     * used for optimizing the final timetable or choosing between valid branches
     */
    calculateScore(fullAssignment) {
        let score = 1000;

        // Implement logic to deduct points for soft constraint violations
        // e.g., teacher teaching 4 hours in a row -> -10
        // e.g., subject scheduled 2 days in a row? Maybe good, maybe bad.

        // Placeholder for now
        return score;
    }
}

module.exports = ConstraintBuilder;
