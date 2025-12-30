const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { readApplications, saveApplication } = require('./utils/store');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Helper to validate email
const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// POST /api/apply
app.post('/api/apply', async (req, res, next) => {
    try {
        const { fullName, email, role, motivation } = req.body;

        if (!fullName || !email || !role || !motivation) {
            return res.status(400).json({ error: 'All fields are required.' });
        }

        if (!isValidEmail(email)) {
            return res.status(400).json({ error: 'Invalid email format.' });
        }

        const newApplication = {
            id: Date.now().toString(),
            fullName,
            email,
            role,
            motivation,
            timestamp: new Date().toISOString()
        };

        await saveApplication(newApplication);
        res.status(201).json(newApplication);
    } catch (err) {
        next(err);
    }
});

// GET /api/applications
app.get('/api/applications', async (req, res, next) => {
    try {
        const applications = await readApplications();
        res.status(200).json(applications);
    } catch (err) {
        next(err);
    }
});

// Root route
app.get('/', (req, res) => {
    res.send('API is running. Use /api/apply or /api/applications.');
});

// Global Error Handling Middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
