const mongoose = require('mongoose');

const MONGO_URI = 'mongodb://127.0.0.1:27017/reigsternow'; // Try 127.0.0.1

console.log('Testing connection to:', MONGO_URI);

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('✅ MongoDB Connection SUCCESS!');
        process.exit(0);
    })
    .catch(err => {
        console.error('❌ MongoDB Connection FAILED:', err.message);
        process.exit(1);
    });
