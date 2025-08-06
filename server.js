const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static(__dirname));
app.use(express.json());

// API endpoint for payment processing (mock)
app.post('/api/process-payment', (req, res) => {
    console.log('Payment request received:', req.body);
    
    // Simulate payment processing
    setTimeout(() => {
        const { paymentMethod, paymentData } = req.body;
        
        // Mock successful payment response
        res.json({
            success: true,
            paymentMethod: paymentMethod,
            orderId: paymentData.orderId || `ORD-${Date.now()}`,
            transactionId: `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            amount: paymentData.amount,
            timestamp: new Date().toISOString(),
            status: 'completed'
        });
    }, 1000);
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Handle 404
app.use((req, res) => {
    res.status(404).json({
        error: 'Not Found',
        message: 'The requested resource was not found'
    });
});

// Error handling
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({
        error: 'Internal Server Error',
        message: 'Something went wrong on the server'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Shopping Cart Server running on http://localhost:${PORT}`);
    console.log(`📁 Static files served from: ${__dirname}`);
    console.log(`🔧 API endpoints available at: http://localhost:${PORT}/api`);
    console.log(`📖 Documentation: http://localhost:${PORT}/README.md`);
});

module.exports = app; 