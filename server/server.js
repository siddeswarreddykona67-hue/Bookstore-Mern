require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const connectDB = require('./config/connect');

const adminRoutes = require('./routes/adminRoutes');
const sellerRoutes = require('./routes/sellerRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
const clientBuildPath = path.join(__dirname, '..', 'client', 'dist');
const hasClientBuild = fs.existsSync(path.join(clientBuildPath, 'index.html'));
const isProduction = process.env.NODE_ENV === 'production';

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Test Route
app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.get('/', (req, res) => {
    if (isProduction && hasClientBuild) {
        res.sendFile(path.join(clientBuildPath, 'index.html'));
        return;
    }
    console.log('Reached the production st')

    res.json({ message: 'BookStore API is running' });
});

// Routes
app.use('/api/admin', adminRoutes);
app.use('/api/seller', sellerRoutes);
app.use('/api/user', userRoutes);

if (isProduction && hasClientBuild) {
    app.use(express.static(clientBuildPath));

    app.get(/^(?!\/api\/|\/uploads\/|\/health).*/, (req, res) => {
        res.sendFile(path.join(clientBuildPath, 'index.html'));
    });
}

// 404 Route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Error Handler
app.use((err, req, res, next) => {
    console.error('Global Error:', err);

    res.status(500).json({
        success: false,
        message: err.message
    });
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});

module.exports = app;