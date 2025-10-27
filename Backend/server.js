const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simple MongoDB connection without deprecated options
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/resume-builder');
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.log('❌ MongoDB connection failed - using in-memory storage');
    console.log('💡 To enable persistent storage, install MongoDB locally');
  }
};

connectDB();

// Routes
app.use('/api', require('./routes/resumeRoutes'));

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Resume Builder API is running',
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'In-Memory'
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Error:', error);
  res.status(500).json({ 
    error: 'Internal server error',
    message: error.message 
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 Health check: http://localhost:${PORT}/health`);
});

// Graceful shutdown
const pdfService = require('./services/pdfService');

process.on('SIGINT', async () => {
  console.log('\n🔄 Shutting down gracefully...');
  await pdfService.close();
  process.exit(0);
});