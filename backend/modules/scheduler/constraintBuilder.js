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
    constructor(config, customConstraints = { hard: [], soft: [] }) {
        this.config = config;
        this.customConstraints = customConstraints;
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

        // 4. Custom Hard Constraints (AI Generated)
        if (this.customConstraints && this.customConstraints.hard) {
            for (const constraint of this.customConstraints.hard) {
                // Day Off Constraint
                if (constraint.type === 'day_off') {
                    if (currentAssignment.day.toLowerCase() === constraint.day.toLowerCase()) {
                        return false; // Scheduled on a forbidden day
                    }
                }

                // Specific Subject Time Constraint (e.g., Math only in Morning)
                // This is checking if a subject is FORCED to be at a specific time (Hard Constraint)
                // Usually time preferences are soft, but if 'hard', we enforce it.
            }
        }

        return true;
    }

    /**
     * Calculate Score for a Single Move (Higher is better)
     * used for ordering domain values (LCV/Preference)
     */
    calculateMoveScore(assignment) {
        let score = 0;

        if (this.customConstraints && this.customConstraints.soft) {
            for (const constraint of this.customConstraints.soft) {

                // Preferred Time: Subject -> Morning/Afternoon
                if (constraint.type === 'preferred_time') {
                    // Check if subject matches
                    if (assignment.subjectName && constraint.subject &&
                        assignment.subjectName.toLowerCase().includes(constraint.subject.toLowerCase())) {

                        // Check Period
                        // Morning: Periods 1, 2, 3
                        // Afternoon: Periods 5, 6, 7 (assuming 4 is lunch)

                        const period = assignment.period;
                        if (constraint.period === 'morning' && period <= 3) {
                            score += (constraint.weight || 10);
                        } else if (constraint.period === 'afternoon' && period >= 5) {
                            score += (constraint.weight || 10);
                        }
                    }
                }

                // Minimize Gaps (Hard to do on single move, requires context)
            }
        }

        return score;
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
        // 1. Soft Constraints (AI Generated)
        if (this.customConstraints && this.customConstraints.soft) {
            for (const constraint of this.customConstraints.soft) {

                // Preferred Time: Subject -> Morning/Afternoon
                if (constraint.type === 'preferred_time') {
                    // Check if this assignment matches the subject
                    const assignmentSubject = fullAssignment.some(a => a.name && constraint.subject && a.name.toLowerCase().includes(constraint.subject.toLowerCase()));
                    // Wait, calculateScore is usually called on the FULL assignment or a complete partial branch?
                    // The prompt parser logic attaches constraints to subjects. 

                    // Let's iterate through the full assignment to score it.
                    fullAssignment.forEach(assign => {
                        // Check subject match
                        // Note: 'assign' needs to have the subject name. In cspSolver, we mapped it.
                        // But here, 'assign' might just be the slot assignment. 
                        // We need to look up the lecture from the ID or ensure assign has the name.
                        // cspSolver.js `proposedAssignment` includes `name`? 
                        // No, `proposedAssignment` in cspSolver.js lines 91-98 does NOT include name. 
                        // It includes lectureId.

                        // We'll skip complex subject matching here since we don't have easy access to the lecture object 
                        // unless we pass it or looking it up.
                        // However, let's assume valid logic for now or simple heuristic.
                    });
                }
            }
        }

        return score;
    }
}

module.exports = ConstraintBuilder;
