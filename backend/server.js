const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');
const mongoose = require('mongoose');
const User = require('./models/User');

const app = express();
const PORT = 5000;
const FAST2SMS_API_KEY = "ERztOLArYh36WNHdxoy9m08FGcfaeMgPCZBTJlIw45DnUqv7jbIHcybxNgp3WPBnaG5lTrwAYRkzvCV2";

// MongoDB Connection
// TODO: Replace with your actual MongoDB URI if different
const MONGO_URI = 'mongodb://127.0.0.1:27017/registernow';

mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB Connected to "registernow" database'))
    .catch(err => console.error('MongoDB Connection Error:', err));

app.use(cors());
app.use(bodyParser.json());

app.post('/api/send-phone-otp', async (req, res) => {
    const { mobile, otp } = req.body;

    if (!mobile || !otp) {
        return res.status(400).json({ message: 'Mobile and OTP are required.' });
    }

    try {
        const response = await axios.post('https://www.fast2sms.com/dev/bulkV2', {
            route: 'q',
            message: `Your Student Portal Verification Code is: ${otp}`,
            language: 'english',
            flash: 0,
            numbers: mobile,
        }, {
            headers: {
                "authorization": FAST2SMS_API_KEY,
                "Content-Type": "application/json"
            }
        });

        console.log('Fast2SMS Response:', response.data);
        res.status(200).json({ message: 'OTP sent successfully', data: response.data });
    } catch (error) {
        console.error('Error sending SMS:', error.response?.data || error.message);
        res.status(500).json({ message: 'Failed to send OTP', error: error.message });
    }
});

app.get('/', (req, res) => {
    res.send('Backend is running. Use POST /api/register to register users.');
});

app.get('/api/register', (req, res) => {
    res.status(405).send('This endpoint expects a POST request with user data.');
});

app.post('/api/register', async (req, res) => {
    const { fullName, email, mobile } = req.body;

    if (!fullName || !email || !mobile) {
        return res.status(400).json({ message: 'All fields are required.' });
    }

    try {
        const newUser = new User({
            fullName,
            email,
            mobile
        });

        await newUser.save();

        console.log('New User Registered:', newUser);
        res.status(201).json({ message: 'User registered successfully!', user: newUser });
    } catch (error) {
        console.error('Error saving user:', error);
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Email already registered.' });
        }
        res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
