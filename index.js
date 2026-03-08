const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Main entry
app.get('/', (req, res) => {
    res.json({ message: "Welcome to the AEGISO Test API!" });
});

// Random API endpoint for testing AEGISO
app.get('/api/test-aegiso', (req, res) => {
    const randomStatus = ['success', 'pending', 'failed', 'timeout'];
    const randomCode = Math.floor(Math.random() * 90000) + 10000;

    res.json({
        service: 'AEGISO_TEST_API',
        timestamp: new Date().toISOString(),
        status: randomStatus[Math.floor(Math.random() * randomStatus.length)],
        data: {
            testId: `AEGISO-TEST-${randomCode}`,
            message: 'Random API response for AEGISO scan testing.',
            mockData: {
                entropy: Math.random().toString(36).substring(7),
                accuracyScore: (Math.random() * 100).toFixed(2),
                threatLevel: randomStatus[Math.floor(Math.random() * randomStatus.length)] === 'failed' ? 'HIGH' : 'LOW'
            }
        }
    });
});

// POST endpoint to validate sample payloads
app.post('/api/validate', (req, res) => {
    const data = req.body;
    const isPayloadValid = data && Object.keys(data).length > 0;

    res.json({
        service: 'AEGISO_TEST_API',
        action: 'validate_payload',
        receivedKeys: isPayloadValid ? Object.keys(data) : [],
        isValid: isPayloadValid && Math.random() > 0.3,
        message: isPayloadValid ? "Payload processed" : "Empty payload"
    });
});

app.listen(port, () => {
    console.log(`AEGISO Test API running on http://localhost:${port}`);
});
