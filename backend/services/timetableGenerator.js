/**
 * Timetable Generator Service
 *
 * Priority logic:
 *   1. If user has added custom subjects/rooms via Institution Settings → use those
 *   2. Otherwise fall back to permanent master data
 *
 * No teacher dependency whatsoever.
 */

const masterDataService = require('./masterDataService');

// ─────────────────────────────────────────────
// TYPE NORMALIZER
// Frontend uses "Theory" / "Lab" / "Practical"
// Master data uses "lecture" / "lab" / "practical"
// ─────────────────────────────────────────────
function normalizeType(type = '') {
    const t = type.toLowerCase();
    if (t === 'theory' || t === 'lecture') return 'lecture';
    if (t === 'lab') return 'lab';
    if (t === 'practical') return 'practical';
    return 'lecture'; // default
}

function normalizeRoomType(type = '') {
    const t = type.toLowerCase();
    if (t === 'classroom' || t === 'seminar hall') return 'classroom';
    if (t === 'lab' || t === 'workshop') return 'lab';
    if (t === 'practical') return 'practical';
    return 'classroom';
}

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────

/**
 * Build a breakMap: startMinute → { name, duration }
 */
function buildBreakMap(breaks) {
    const map = new Map();
    (breaks || []).forEach(b => {
        const [h, m] = (b.startTime || '13:00').split(':');
        const startMin = parseInt(h) * 60 + parseInt(m);
        map.set(startMin, { name: b.name || 'Break', duration: parseInt(b.duration) || 60 });
    });
    return map;
}

/**
 * Generate ordered time slots, correctly handling breaks at any duration.
 * Handles the case where break duration is not a multiple of slotDuration
 * (e.g. 15-min break with 60-min slots causes slots to land at :15 offsets,
 *  which would skip a break starting at a round hour).
 *
 * Algorithm:
 *   At each step, check if current time falls inside any break window.
 *   If yes → emit break slot, advance by break duration.
 *   If no  → emit teaching slot, advance by slotDuration.
 *   After advancing, also check if we skipped over a break start — if so,
 *   rewind to the break start and emit it before continuing.
 */
function generateTimeSlots(startMinutes, endMinutes, slotDuration, breaks) {
    const slots = [];

    // Build sorted array of breaks: [{ startMin, endMin, name, duration }]
    const breakWindows = (breaks || []).map(b => {
        const [h, m] = (b.startTime || '13:00').split(':');
        const startMin = parseInt(h) * 60 + parseInt(m);
        const dur = parseInt(b.duration) || 60;
        return { startMin, endMin: startMin + dur, name: b.name || 'Break', duration: dur };
    }).sort((a, b) => a.startMin - b.startMin);

    const toTime = (min) => {
        const h = Math.floor(min / 60).toString().padStart(2, '0');
        const m = (min % 60).toString().padStart(2, '0');
        return `${h}:${m}`;
    };

    // Check if a minute value falls inside a break window
    const getBreakAt = (min) => breakWindows.find(b => min >= b.startMin && min < b.endMin);
    // Check if a break starts between prevMin (exclusive) and nextMin (exclusive)
    const getBreakBetween = (prevMin, nextMin) =>
        breakWindows.find(b => b.startMin > prevMin && b.startMin < nextMin);

    // Track which breaks have been emitted
    const emittedBreaks = new Set();

    let current = startMinutes;

    while (current < endMinutes) {
        // 1. Check if we are inside a break window
        const activeBreak = getBreakAt(current);
        if (activeBreak && !emittedBreaks.has(activeBreak.startMin)) {
            // Snap to break start if we landed mid-break
            slots.push({ time: toTime(activeBreak.startMin), isBreak: true, breakName: activeBreak.name, duration: activeBreak.duration });
            emittedBreaks.add(activeBreak.startMin);
            current = activeBreak.endMin;
            continue;
        }
        if (activeBreak) {
            // Already emitted this break, skip to end
            current = activeBreak.endMin;
            continue;
        }

        // 2. Check if a break starts before our next slot would land
        const nextSlotEnd = current + slotDuration;
        const skippedBreak = getBreakBetween(current, nextSlotEnd);
        if (skippedBreak && !emittedBreaks.has(skippedBreak.startMin)) {
            // Emit teaching slot up to break, then the break
            slots.push({ time: toTime(current), isBreak: false, duration: skippedBreak.startMin - current });
            slots.push({ time: toTime(skippedBreak.startMin), isBreak: true, breakName: skippedBreak.name, duration: skippedBreak.duration });
            emittedBreaks.add(skippedBreak.startMin);
            current = skippedBreak.endMin;
            continue;
        }

        // 3. Normal teaching slot
        slots.push({ time: toTime(current), isBreak: false, duration: slotDuration });
        current += slotDuration;
    }

    // Emit any breaks that were never reached (e.g. break after endTime — skip those)
    // but emit breaks that fall exactly at endTime boundary
    for (const brk of breakWindows) {
        if (!emittedBreaks.has(brk.startMin) && brk.startMin < endMinutes) {
            slots.push({ time: toTime(brk.startMin), isBreak: true, breakName: brk.name, duration: brk.duration });
            emittedBreaks.add(brk.startMin);
        }
    }

    // Sort all slots by time
    slots.sort((a, b) => {
        const [ah, am] = a.time.split(':').map(Number);
        const [bh, bm] = b.time.split(':').map(Number);
        return (ah * 60 + am) - (bh * 60 + bm);
    });

    return slots;
}

/** Fisher-Yates shuffle */
function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// ─────────────────────────────────────────────
// DATA RESOLVER
// Decides whether to use user data or master data
// ─────────────────────────────────────────────

/**
 * Resolve subjects to use for generation.
 * User subjects take priority; master data is the fallback.
 *
 * @param {Array}  userSubjects - subjects from institutionData (may be empty)
 * @param {string} department
 * @returns {{ lectures: Array, labs: Array, practicals: Array }}
 */
function resolveSubjects(userSubjects, department) {
    // Filter user subjects for this department
    const deptUserSubjects = (userSubjects || []).filter(
        s => !s.department || s.department === department || s.department === ''
    );

    if (deptUserSubjects.length > 0) {
        console.log(`  📚 Using ${deptUserSubjects.length} user-defined subjects for ${department}`);
        const normalized = deptUserSubjects.map(s => ({
            name: s.name,
            type: normalizeType(s.type),
            hoursPerWeek: parseInt(s.credits) || 3
        }));
        return {
            lectures: normalized.filter(s => s.type === 'lecture'),
            labs: normalized.filter(s => s.type === 'lab'),
            practicals: normalized.filter(s => s.type === 'practical')
        };
    }

    // Fall back to master data
    console.log(`  📚 No user subjects found — using master data for ${department}`);
    const masterSubjects = masterDataService.getSubjectsForDepartment(department);
    return {
        lectures: masterSubjects.filter(s => s.type === 'lecture'),
        labs: masterSubjects.filter(s => s.type === 'lab'),
        practicals: masterSubjects.filter(s => s.type === 'practical')
    };
}

/**
 * Resolve venues (rooms + labs) to use for generation.
 * User rooms take priority; master data is the fallback.
 *
 * @param {Array} userRooms - rooms from institutionData (may be empty)
 * @returns {{ classrooms: Array, labs: Array, practicals: Array, all: Array }}
 */
function resolveVenues(userRooms) {
    if (userRooms && userRooms.length > 0) {
        console.log(`  🏫 Using ${userRooms.length} user-defined rooms`);
        const normalized = userRooms.map((r, i) => ({
            id: r.id || `USER_R${i}`,
            name: r.name,
            type: normalizeRoomType(r.type),
            capacity: parseInt(r.capacity) || 60
        }));
        return {
            classrooms: normalized.filter(r => r.type === 'classroom'),
            labs: normalized.filter(r => r.type === 'lab'),
            practicals: normalized.filter(r => r.type === 'practical'),
            all: normalized
        };
    }

    // Fall back to master data
    console.log(`  🏫 No user rooms found — using master data rooms`);
    const all = masterDataService.getAllVenues();
    return {
        classrooms: all.filter(v => v.type === 'classroom'),
        labs: all.filter(v => v.type === 'lab'),
        practicals: all.filter(v => v.type === 'practical'),
        all
    };
}

// ─────────────────────────────────────────────
// LECTURE POOL BUILDER
// ─────────────────────────────────────────────

function buildLecturePool(lectures, labs, practicals, semester, workingDays) {
    const pool = [];
    const semNum = parseInt(semester) || 1;

    // Pick a rotating subset of lectures based on semester
    const subjectsPerSem = Math.min(6, lectures.length || 6);
    const startIdx = ((semNum - 1) * subjectsPerSem) % Math.max(lectures.length, 1);
    const selectedLectures = lectures.length > 0
        ? [
            ...lectures.slice(startIdx, startIdx + subjectsPerSem),
            ...lectures.slice(0, Math.max(0, subjectsPerSem - (lectures.length - startIdx)))
        ].slice(0, subjectsPerSem)
        : [];

    selectedLectures.forEach(sub => {
        const count = Math.min(sub.hoursPerWeek || 3, workingDays.length);
        for (let i = 0; i < count; i++) {
            pool.push({ subject: sub.name, type: 'lecture' });
        }
    });

    // Add lab (1 per week)
    if (labs.length > 0) {
        const lab = labs[semNum % labs.length];
        const count = Math.min(lab.hoursPerWeek || 2, 2);
        for (let i = 0; i < count; i++) {
            pool.push({ subject: lab.name, type: 'lab' });
        }
    }

    // Add practical (1 per week)
    if (practicals.length > 0) {
        const prac = practicals[semNum % practicals.length];
        const count = Math.min(prac.hoursPerWeek || 2, 2);
        for (let i = 0; i < count; i++) {
            pool.push({ subject: prac.name, type: 'practical' });
        }
    }

    return shuffle(pool);
}

// ─────────────────────────────────────────────
// MAIN GENERATOR
// ─────────────────────────────────────────────

/**
 * Generate a conflict-free timetable.
 *
 * @param {Object} config
 *   - department, semester, sections
 *   - startTime (minutes), endTime (minutes), slotDuration (minutes)
 *   - breaks: [{ name, startTime: "HH:MM", duration }]
 *   - workingDays: ["Monday", ...]
 *   - userSubjects: [] (from institutionData.subjects — may be empty)
 *   - userRooms:    [] (from institutionData.rooms    — may be empty)
 *
 * @returns {Object} schedule: { "A": { "Monday": [...slots] }, ... }
 */
function generateTimetable(config) {
    const {
        department = 'Computer Science',
        semester = '1',
        sections = ['A'],
        startTime = 540,
        endTime = 1020,
        slotDuration = 60,
        breaks = [{ startTime: '13:00', duration: 60, name: 'Lunch Break' }],
        workingDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        userSubjects = [],
        userRooms = []
    } = config;

    console.log(`\n🔧 Resolving data sources...`);

    // 1. Resolve subjects and venues (user data → master data fallback)
    const { lectures, labs, practicals } = resolveSubjects(userSubjects, department);
    const venues = resolveVenues(userRooms);

    // 2. Generate time slots (includes break slots inline)
    const timeSlots = generateTimeSlots(startTime, endTime, slotDuration, breaks);

    console.log(`  ⏱  Time slots: ${timeSlots.filter(s => !s.isBreak).length} teaching + ${timeSlots.filter(s => s.isBreak).length} break(s)`);
    console.log(`  📖 Lectures: ${lectures.length}, Labs: ${labs.length}, Practicals: ${practicals.length}`);
    console.log(`  🏛  Classrooms: ${venues.classrooms.length}, Labs: ${venues.labs.length}, Practicals: ${venues.practicals.length}`);

    // 3. Generate schedule for each section
    const schedule = {};

    sections.forEach(section => {
        const lecturePool = buildLecturePool(lectures, labs, practicals, semester, workingDays);
        let poolIdx = 0;

        // Track room usage per slot: roomUsage[day][time] = Set<roomId>
        const roomUsage = {};
        workingDays.forEach(day => { roomUsage[day] = {}; });

        // Track subjects used per day (avoid repeating same subject in one day)
        const subjectPerDay = {};
        workingDays.forEach(day => { subjectPerDay[day] = new Set(); });

        schedule[section] = {};
        workingDays.forEach(day => schedule[section][day] = []);

        // Fill horizontally (time-first) to distribute load evenly
        timeSlots.forEach(slot => {
            workingDays.forEach(day => {
                const daySlots = schedule[section][day];

                // Break slot — insert as-is
                if (slot.isBreak) {
                    daySlots.push({
                        time: slot.time,
                        subject: slot.breakName || 'Break',
                        room: '—',
                        type: 'break'
                    });
                    return;
                }

                // Pool exhausted — free period
                if (poolIdx >= lecturePool.length) {
                    daySlots.push({ time: slot.time, subject: 'Free Period', room: '—', type: 'free' });
                    return;
                }

                // Try to assign a lecture from pool
                let assigned = false;
                let attempts = 0;
                const poolStart = poolIdx;

                while (!assigned && attempts < lecturePool.length) {
                    const lecture = lecturePool[(poolStart + attempts) % lecturePool.length];
                    attempts++;

                    // Soft: avoid same subject twice in same day
                    if (subjectPerDay[day].has(lecture.subject)) continue;

                    // Pick venue by type
                    let venue = null;
                    if (lecture.type === 'lab') {
                        venue = venues.labs.find(l => !roomUsage[day][slot.time]?.has(l.id));
                        if (!venue) venue = venues.all.find(v => !roomUsage[day][slot.time]?.has(v.id));
                    } else if (lecture.type === 'practical') {
                        venue = venues.practicals.find(p => !roomUsage[day][slot.time]?.has(p.id));
                        if (!venue) venue = venues.all.find(v => !roomUsage[day][slot.time]?.has(v.id));
                    } else {
                        venue = venues.classrooms.find(r => !roomUsage[day][slot.time]?.has(r.id));
                        if (!venue) venue = venues.all.find(v => !roomUsage[day][slot.time]?.has(v.id));
                    }

                    if (!venue) continue; // All rooms busy this slot

                    // Mark room as used
                    if (!roomUsage[day][slot.time]) roomUsage[day][slot.time] = new Set();
                    roomUsage[day][slot.time].add(venue.id);
                    subjectPerDay[day].add(lecture.subject);

                    daySlots.push({
                        time: slot.time,
                        subject: lecture.subject,
                        room: venue.name,
                        type: lecture.type
                    });

                    // Remove lecture from pool
                    const actualIdx = lecturePool.findIndex(
                        (l, i) => i >= poolIdx && l.subject === lecture.subject && l.type === lecture.type
                    );
                    if (actualIdx !== -1) {
                        [lecturePool[poolIdx], lecturePool[actualIdx]] = [lecturePool[actualIdx], lecturePool[poolIdx]];
                        poolIdx++;
                    }

                    assigned = true;
                }

                if (!assigned) {
                    daySlots.push({ time: slot.time, subject: 'Free Period', room: '—', type: 'free' });
                }
            });
        });
    });

    return schedule;
}

module.exports = generateTimetable;
