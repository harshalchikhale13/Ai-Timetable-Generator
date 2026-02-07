const express = require('express');
const router = express.Router();

/**
 * POST /api/ai/parse-prompt
 * Parse natural language prompt into structured constraints
 */
router.post('/parse-prompt', async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json({
                success: false,
                error: 'Prompt is required'
            });
        }

        // TODO: Implement AI prompt parsing
        // For now, return a placeholder response
        res.json({
            success: true,
            message: 'AI prompt parser - Coming soon',
            data: {
                prompt,
                parsed: {
                    department: 'Computer Science',
                    semester: 1,
                    days: 5,
                    slotsPerDay: 6,
                    lunchSlot: 4
                }
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

module.exports = router;
