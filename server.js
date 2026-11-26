const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

// Serve the frontend from the public directory.
app.use(express.static(path.join(__dirname, 'public')));

// GET /api/services - returns the cloud service catalog.
app.get('/api/services', (req, res) => {
    res.json([
        {
            serviceId: 1,
            serviceName: 'Amazon EC2',
            category: 'IaaS',
            pricingModel: 'Pay-as-you-go'
        },
        {
            serviceId: 2,
            serviceName: 'AWS Lambda',
            category: 'PaaS',
            pricingModel: 'Pay-per-request'
        },
        {
            serviceId: 3,
            serviceName: 'Amazon S3',
            category: 'IaaS',
            pricingModel: 'Pay-per-GB stored'
        },
        {
            serviceId: 4,
            serviceName: 'Google Cloud Run',
            category: 'PaaS',
            pricingModel: 'Pay-per-use'
        }
    ]);
});

// GET /api/status - returns application health metadata.
app.get('/api/status', (req, res) => {
    res.json({
        status: 'Operational',
        developer: 'Rohan Rajesh Tank',
        environment: 'Cloud PaaS'
    });
});

// Start the server when run locally.
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Cloud Catalog server running on port ${PORT}`);
    });
}

// Export the Express app for Vercel's serverless runtime.
module.exports = app;
