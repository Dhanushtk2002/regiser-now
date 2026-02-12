const mongoose = require('mongoose');
const User = require('./models/User');

const MONGO_URI_REIG = 'mongodb://127.0.0.1:27017/reigsternow';

async function checkData() {
    try {
        await mongoose.connect(MONGO_URI_REIG);
        console.log(`Connected to: ${MONGO_URI_REIG}`);

        const count = await User.countDocuments();
        console.log(`Total Users in 'reigsternow': ${count}`);

        if (count > 0) {
            const users = await User.find().sort({ registeredAt: -1 }).limit(5);
            console.log('Recent Users:');
            users.forEach(u => console.log(` - ${u.fullName} (${u.email})`));
        } else {
            console.log('No users found in this database.');
        }

    } catch (err) {
        console.error('Error:', err.message);
    } finally {
        await mongoose.connection.close();
    }
}

checkData();
