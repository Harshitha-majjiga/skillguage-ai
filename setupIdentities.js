const mongoose = require('mongoose');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

const setupIdentities = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected for Seed...');

        const identities = [
            {
                name: 'Alex Mercer',
                email: 'alex@skillgauge.ai',
                password: 'password123',
                role: 'user'
            },
            {
                name: 'New Recruit',
                email: 'recruit@skillgauge.ai',
                password: 'password123',
                role: 'user'
            },
            {
                name: 'Platform Director',
                email: 'director@skillgauge.ai',
                password: 'poweradmin789',
                role: 'admin'
            },
            {
                name: 'Developer Account',
                email: 'developer@skillgauge.ai',
                password: 'password123',
                role: 'admin'
            }
        ];

        for (const identity of identities) {
            // Delete if exists to fix corrupted passwords
            await User.deleteOne({ email: identity.email });

            // Create user (this will trigger the pre-save hook with the fixed code)
            await User.create(identity);
            console.log(`Identity Reset/Created: ${identity.email}`);
        }

        console.log('All IDs synchronized with central database.');
        process.exit();
    } catch (error) {
        console.error('Seeding Error:', error);
        process.exit(1);
    }
};

setupIdentities();
