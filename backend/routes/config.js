const express = require('express');
const router = express.Router();
const JsonStore = require('../modules/storage/jsonStore');

const configStore = new JsonStore('config.json');

/**
 * GET /api/config
 * Get configuration
 */
router.get('/', async (req, res) => {
    try {
        const config = await configStore.readAll();

        // Config file stores a single object, not an array
        // Return the first item or default config
        const configData = config.length > 0 ? config[0] : {
            sectionTitles: {
                teachersAndSubjects: 'Teachers & Subjects'
            },
            appSettings: {}
        };

        res.json({
            success: true,
            data: configData
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

/**
 * PUT /api/config
 * Update configuration
 */
router.put('/', async (req, res) => {
    try {
        const updates = req.body;

        // Get existing config
        const config = await configStore.readAll();

        if (config.length === 0) {
            // Create new config
            const newConfig = await configStore.create(updates);
            return res.json({
                success: true,
                message: 'Configuration created successfully',
                data: newConfig
            });
        }

        // Update existing config
        const existingConfig = config[0];
        const updatedConfig = await configStore.update(existingConfig.id, updates);

        res.json({
            success: true,
            message: 'Configuration updated successfully',
            data: updatedConfig
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

module.exports = router;
