const express = require('express');
const router = express.Router();

/**
 * POST /api/ai/parse-prompt
 * Parse natural language prompt into structured constraints
 */
const PromptParser = require('../modules/ai/promptParser');
const JsonStore = require('../modules/storage/jsonStore');

const teachersStore = new JsonStore('teachers.json');
const subjectsStore = new JsonStore('subjects.json');

/**
 * POST /api/ai/parse-prompt
 * Parse natural language prompt into structured constraints
 */
router.post('/parse-prompt', async (req, res) => {
    try {
        const { prompt, institutionData } = req.body;

        if (!prompt) {
            return res.status(400).json({
                success: false,
                error: 'Prompt is required'
            });
        }

        // 1. Get Context Data (Subjects, Teachers)
        let subjects = [];
        let teachers = [];

        if (institutionData) {
            subjects = institutionData.subjects || [];
            teachers = institutionData.teachers || [];
        } else {
            subjects = await subjectsStore.readAll();
            teachers = await teachersStore.readAll();
        }

        // 2. Parse Prompt
        const parser = new PromptParser(subjects, teachers);
        const result = parser.parse(prompt);

        // 3. Return Parsed Data
        res.json({
            success: true,
            message: 'Prompt parsed successfully',
            data: {
                original: prompt,
                constraints: result.extractedConstraints,
                summary: result.summary,
                // Also return an enhanced configuration suggestion based on parsing
                enhancedConfig: {
                    department: 'Computer Science', // Extracted from prompt or default
                    semester: '1', // Extracted or default
                    // In a real AI, these would be smarter. 
                    // RegEx parser is limited for department/semester extraction unless we add rules.
                    suggestions: result.summary
                }
            }
        });

    } catch (error) {
        console.error("AI Parse Error:", error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

module.exports = router;
