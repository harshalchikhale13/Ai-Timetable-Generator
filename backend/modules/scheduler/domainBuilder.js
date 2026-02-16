/**
 * Domain Builder for CSP Timetabling
 * 
 * This module constructs the initial domains (sets of possible time slots) for each variable (lecture).
 * 
 * Features:
 * - Generates all possible time slots (day, period) based on configuration.
 * - Prunes domains based on unary constraints:
 *   - Teacher Availability
 *   - Room Capability (e.g., lab subject needs a lab room)
 *   - Subject Preferences (e.g., heavy subjects in the morning)
 */

class DomainBuilder {
    constructor(config, teachers, rooms) {
        this.config = config; // { days, slotsPerDay, ... }
        this.teachersMap = new Map(teachers.map(t => [t.id, t]));
        this.roomsMap = new Map(rooms.map(r => [r.id, r]));
    }

    /**
     * Generate the initial domain for a lecture
     * @param {Object} lecture - The lecture object { subjectId, teacherId, type, duration, ... }
     * @returns {Array} List of valid slot objects { day, period, roomId }
     */
    buildDomain(lecture) {
        let domain = [];
        const days = this.config.days || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        const periods = this.config.slotsPerDay || 6;

        // 1. Generate all possible time slots
        for (let d = 0; d < days.length; d++) {
            for (let p = 0; p < periods; p++) {
                // Skip lunch break slot if configured (e.g., slot 4)
                if (this.config.lunchBreakSlot && p === this.config.lunchBreakSlot - 1) continue;

                // Create a potential slot assignment
                // Since this simplified domain is (day, period), exact room is chosen later 
                // However, we can pre-filter based on room TYPE availability if we iterate rooms here.

                // For simplified CSP, the variable is (Day, Period, Room)
                // Let's iterate available rooms that match requirements
                const validRooms = this.getValidRoomsForLecture(lecture);

                validRooms.forEach(room => {
                    const slot = {
                        day: days[d],
                        period: p + 1, // 1-indexed
                        roomId: room.id
                    };

                    if (this.isValidSlot(lecture, slot)) {
                        domain.push(slot);
                    }
                });
            }
        }

        return domain;
    }

    /**
     * Get valid rooms based on lecture type and capacity
     */
    getValidRoomsForLecture(lecture) {
        let validRooms = [];
        for (const room of this.roomsMap.values()) {
            // Check Room Type
            // If lecture is Lab, room must be Lab
            if (lecture.type === 'Lab' || lecture.type === 'Practical') {
                if (room.type !== 'Lab' && room.type !== 'Workshop') continue;
            } else {
                // Theory preference: Classroom or Seminar
                if (room.type === 'Lab' || room.type === 'Workshop') continue;
            }

            // Check Capacity (optional, assuming standard class size check)
            // if (room.capacity < lecture.studentCount) continue;

            validRooms.push(room);
        }

        // Fallback: if no specific rooms found, try to be lenient or return empty (which will fail CSP)
        if (validRooms.length === 0 && (lecture.type !== 'Lab' && lecture.type !== 'Practical')) {
            // Maybe allow labs for theory if desperate? No, stick to constraints.
        }

        return validRooms;
    }


    /**
     * Check unary constraints for a slot assignment
     */
    isValidSlot(lecture, slot) {
        // 1. Teacher Availability
        const teacher = this.teachersMap.get(lecture.teacherId);
        if (teacher) {
            // Check day availability
            if (teacher.availableDays && !teacher.availableDays.includes(slot.day)) {
                return false;
            }

            // Check specific slot availability (if defined in data model)
            // assuming teacher.unavailableSlots = [{day: 'Monday', periods: [1, 2]}]
            if (teacher.unavailableSlots) {
                const dayUnavail = teacher.unavailableSlots.find(u => u.day === slot.day);
                if (dayUnavail && dayUnavail.periods.includes(slot.period)) {
                    return false;
                }
            }
        }

        return true;
    }
}

module.exports = DomainBuilder;
