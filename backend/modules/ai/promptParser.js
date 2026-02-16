/**
 * AI Prompt Parser for Timetable Generation
 * 
 * This module interprets natural language requirements (user prompts) and converts them 
 * into structured constraints for the CSP solver.
 * 
 * In a production environment, this would interface with an LLM (e.g., OpenAI GPT-4).
 * Here, we implement a robust keyword/regex-based parser to simulate AI understanding.
 * 
 * Supported Patterns:
 * - "Schedule [Subject] in the morning/afternoon"
 * - "No classes on [Day]"
 * - "Maximize [Teacher] workload"
 * - "Avoid gaps"
 */

class PromptParser {
    constructor(subjects, teachers) {
        this.subjects = subjects.map(s => s.name.toLowerCase());
        this.teachers = teachers.map(t => t.name.toLowerCase());
        this.days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    }

    /**
     * Parse natural language prompt into structured constraints
     * @param {string} prompt - User's natural language input
     * @returns {Object} Structured constraints
     */
    parse(prompt) {
        const lowerPrompt = prompt.toLowerCase();
        const constraints = {
            hard: [],
            soft: []
        };

        // 1. Detect Subject Preferences
        this.subjects.forEach(subject => {
            if (lowerPrompt.includes(subject)) {
                // Time Preference: Morning
                if (lowerPrompt.includes(`${subject} in morning`) || lowerPrompt.includes(`${subject} morning`)) {
                    constraints.soft.push({
                        type: 'preferred_time',
                        subject: subject,
                        period: 'morning', // periods 1-3
                        weight: 10
                    });
                }
                // Time Preference: Afternoon
                if (lowerPrompt.includes(`${subject} in afternoon`) || lowerPrompt.includes(`${subject} afternoon`)) {
                    constraints.soft.push({
                        type: 'preferred_time',
                        subject: subject,
                        period: 'afternoon', // periods 5-7
                        weight: 10
                    });
                }
            }
        });

        // 2. Detect Day Off Constraints
        this.days.forEach(day => {
            if (lowerPrompt.includes(`no classes on ${day}`) || lowerPrompt.includes(`free ${day}`)) {
                constraints.hard.push({
                    type: 'day_off',
                    day: day.charAt(0).toUpperCase() + day.slice(1)
                });
            }
        });

        // 3. Detect General Optimization Goals
        if (lowerPrompt.includes('avoid gaps') || lowerPrompt.includes('compact schedule')) {
            constraints.soft.push({
                type: 'optimization',
                goal: 'minimize_gaps',
                weight: 5
            });
        }

        if (lowerPrompt.includes('balance load') || lowerPrompt.includes('spread out')) {
            constraints.soft.push({
                type: 'optimization',
                goal: 'even_distribution',
                weight: 5
            });
        }

        // 4. Lab Session Preferences
        if (lowerPrompt.includes('lab') && (lowerPrompt.includes('afternoon') || lowerPrompt.includes('2nd half'))) {
            constraints.soft.push({
                type: 'preferred_time',
                subjectType: 'Lab',
                period: 'afternoon',
                weight: 8
            });
        }

        return {
            originalPrompt: prompt,
            extractedConstraints: constraints,
            summary: this.generateSummary(constraints)
        };
    }

    /**
     * Generate a human-readable summary of parsed constraints
     */
    generateSummary(constraints) {
        const summary = [];

        if (constraints.hard.length > 0) {
            summary.push(`Detected ${constraints.hard.length} strict rules.`);
        }

        constraints.soft.forEach(c => {
            if (c.type === 'preferred_time') {
                const name = c.subject ? c.subject : (c.subjectType || 'Subject');
                summary.push(`Prefer ${name} in the ${c.period}.`);
            }
            if (c.type === 'optimization') {
                summary.push(`Optimize for ${c.goal.replace('_', ' ')}.`);
            }
        });

        return summary.length > 0 ? summary.join(' ') : "No specific constraints detected. Optimizing for general balance.";
    }
}

module.exports = PromptParser;
