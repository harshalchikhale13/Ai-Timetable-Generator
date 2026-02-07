const express = require('express');
const router = express.Router();
const JsonStore = require('../modules/storage/jsonStore');

const chartsStore = new JsonStore('charts.json');

/**
 * GET /api/charts/:timetableId
 * Get charts data for a timetable
 */
router.get('/:timetableId', async (req, res) => {
    try {
        const charts = await chartsStore.findBy({ timetableId: req.params.timetableId });

        if (charts.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'Charts not found for this timetable'
            });
        }

        res.json({
            success: true,
            data: charts[0]
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

module.exports = router;
