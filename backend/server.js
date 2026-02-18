const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const { PORT } = require('./config/constants');

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Import routes
const teachersRouter = require('./routes/teachers');
const subjectsRouter = require('./routes/subjects');
const timetableRouter = require('./routes/timetable');
const aiRouter = require('./routes/ai');
const chartsRouter = require('./routes/charts');
const configRouter = require('./routes/config');

// API Routes
app.use('/api/teachers', teachersRouter);
app.use('/api/subjects', subjectsRouter);
app.use('/api/timetable', timetableRouter);
app.use('/api/ai', aiRouter);
app.use('/api/charts', chartsRouter);
app.use('/api/config', configRouter);

// Master Data endpoint — permanent subjects, rooms, labs (no teachers)
const masterDataService = require('./services/masterDataService');
app.get('/api/master-data', (req, res) => {
    res.json({
        success: true,
        data: {
            departments: masterDataService.getDepartments(),
            subjects: masterDataService.getAllSubjects(),
            rooms: masterDataService.getRooms(),
            labs: masterDataService.getLabs()
        }
    });
});


// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'AI Timetable Generator Backend is running',
        timestamp: new Date().toISOString(),
        algorithm: 'Constraint Satisfaction Problem (CSP) with Backtracking and Forward Checking'
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        name: 'AI-Based College Timetable Generator',
        version: '1.0.0',
        description: 'Backend API for timetable generation using CSP algorithm',
        algorithm: 'Constraint Satisfaction Problem (CSP) with Backtracking and Forward Checking',
        features: [
            'Teacher & Subject Management',
            'AI Prompt Parsing',
            'CSP-based Timetable Generation',
            'Conflict Graph Pre-detection',
            'Slot Regeneration',
            'Analytics & Charts'
        ],
        endpoints: {
            teachers: '/api/teachers',
            subjects: '/api/subjects',
            timetable: '/api/timetable',
            ai: '/api/ai',
            charts: '/api/charts',
            config: '/api/config',
            health: '/api/health'
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(err.status || 500).json({
        error: {
            message: err.message || 'Internal Server Error',
            status: err.status || 500
        }
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: {
            message: 'Endpoint not found',
            status: 404,
            path: req.path
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log('='.repeat(60));
    console.log('🚀 AI-Based College Timetable Generator Backend');
    console.log('='.repeat(60));
    console.log(`📡 Server running on: http://localhost:${PORT}`);
    console.log(`🧠 Algorithm: CSP with Backtracking & Forward Checking`);
    console.log(`💾 Storage: JSON Files`);
    console.log(`🤖 AI: Prompt Parsing (Isolated)`);
    console.log('='.repeat(60));
    console.log('Available endpoints:');
    console.log(`  - GET  /api/health`);
    console.log(`  - GET  /api/teachers`);
    console.log(`  - POST /api/teachers`);
    console.log(`  - GET  /api/subjects`);
    console.log(`  - POST /api/subjects`);
    console.log(`  - POST /api/timetable/generate`);
    console.log(`  - POST /api/ai/parse-prompt`);
    console.log('='.repeat(60));
});

module.exports = app;
