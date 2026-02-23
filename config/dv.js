const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = process.env.DATABASE_URI;
        await mongoose.connect(conn);
        console.log('MongoDB Connected');
    } catch (error) {
        console.error('MongoDB Connection Error:', error);
        process.exit(1);
    }
};

module.exports = connectDB;