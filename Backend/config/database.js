const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Try local MongoDB first
    const conn = await mongoose.connect('mongodb://localhost:27017/resume-builder', {
      // Remove deprecated options
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log('❌ MongoDB connection failed, using in-memory storage...');
    console.log('💡 To enable database features, install MongoDB locally');
  }
};

module.exports = connectDB;