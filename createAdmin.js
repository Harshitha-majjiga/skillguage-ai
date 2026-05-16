const mongoose = require('mongoose');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        const adminExists = await User.findOne({ email: 'director@skillgauge.ai' });
        if (adminExists) {
            console.log('Admin already exists.');
            process.exit();
        }

        const admin = await User.create({
            name: 'SkillGauge Director',
            email: 'director@skillgauge.ai',
            password: 'poweradmin789',
            role: 'admin'
        });

        console.log('New Admin user created successfully:');
        console.log('Email: director@skillgauge.ai');
        console.log('Password: poweradmin789');

        process.exit();
    } catch (error) {
        console.error('Error creating admin:', error);
        process.exit(1);
    }
};

createAdmin();
