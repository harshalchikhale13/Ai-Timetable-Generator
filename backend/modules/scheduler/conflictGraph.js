/**
 * Conflict Graph Construction for CSP Timetabling
 * 
 * This module builds a graph where:
 * - Nodes represent lecture instances (e.g., "Math Class for Section A")
 * - Edges represent conflicts between lectures (cannot be scheduled at the same time)
 * 
 * Conflict Types:
 * 1. Teacher Conflict: Same teacher cannot teach two classes simultaneously
 * 2. Group Conflict: Same student group (section) cannot have two classes simultaneously
 * 3. Room Conflict: Same room cannot host two classes simultaneously (handled dynamically during assignment, 
 *    but hard constraints can be pre-calculated if rooms are pre-assigned)
 */

class ConflictGraph {
    constructor(lectures) {
        this.lectures = lectures; // Array of lecture objects
        this.adjacencyList = new Map(); // Map<lectureId, Set<lectureId>>
        this.buildGraph();
    }

    /**
     * Initialize the graph nodes
     */
    initializeNodes() {
        this.lectures.forEach(lecture => {
            this.adjacencyList.set(lecture.id, new Set());
        });
    }

    /**
     * Build the conflict graph
     */
    buildGraph() {
        this.initializeNodes();

        for (let i = 0; i < this.lectures.length; i++) {
            for (let j = i + 1; j < this.lectures.length; j++) {
                const lectureA = this.lectures[i];
                const lectureB = this.lectures[j];

                if (this.areConflicting(lectureA, lectureB)) {
                    this.addEdge(lectureA.id, lectureB.id);
                }
            }
        }
    }

    /**
     * Check if two lectures conflict
     */
    areConflicting(lectureA, lectureB) {
        // 1. Teacher Conflict: Same teacher
        if (lectureA.teacherId && lectureB.teacherId && lectureA.teacherId === lectureB.teacherId) {
            return true;
        }

        // 2. Group/Section Conflict: Same student group
        // If they belong to the same section of the same semester/department
        if (lectureA.section === lectureB.section &&
            lectureA.semester === lectureB.semester &&
            lectureA.department === lectureB.department) {
            return true;
        }

        // 3. Pre-assigned Room Conflict (if applicable)
        if (lectureA.roomId && lectureB.roomId && lectureA.roomId === lectureB.roomId) {
            return true;
        }

        return false;
    }

    /**
     * Add an edge between two nodes
     */
    addEdge(idA, idB) {
        this.adjacencyList.get(idA).add(idB);
        this.adjacencyList.get(idB).add(idA);
    }

    /**
     * Get conflicting lectures for a specific lecture
     */
    getConflicts(lectureId) {
        return this.adjacencyList.get(lectureId) || new Set();
    }

    /**
     * Get the degree of a node (number of conflicts)
     * Used for variable ordering heuristics (Degree Heuristic)
     */
    getDegree(lectureId) {
        return this.getConflicts(lectureId).size;
    }
}

module.exports = ConflictGraph;
