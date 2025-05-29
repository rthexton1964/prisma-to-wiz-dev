const express = require('express');
const path = require('path');
const app = express();

// Get port from environment or use 3000 for local
const PORT = process.env.PORT || 3000;

// Serve static files from current directory
app.use(express.static(__dirname));

// Route for main pages
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/migration-utility', (req, res) => {
    res.sendFile(path.join(__dirname, 'migration_report_new.html'));
});

app.get('/converter', (req, res) => {
    res.sendFile(path.join(__dirname, 'prisma_wiz_converter.html'));
});

// Catch all handler: send back React's index.html file for any non-API routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 Prisma to Wiz Migration Utility running on port ${PORT}`);
    console.log(`📱 Access the app at: http://localhost:${PORT}`);
});
