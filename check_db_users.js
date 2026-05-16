const mongoose = require('mongoose');
const User = require('./models/User');
const dotenv = require('dotenv');
dotenv.config();

const checkUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        // Ensure New User exists
        let newUser = await User.findOne({ email: 'user@example.com' });
        if (!newUser) {
            await User.create({
                name: 'New User',
                email: 'user@example.com',
                password: 'password123',
                role: 'user'
            });
            console.log('--- Created user@example.com ---');
        }

        const users = await User.find({});
        console.log('--- Current Users in DB ---');
        users.forEach(u => {
            console.log(`- Email: ${u.email}`);
            console.log(`  Role:  ${u.role}`);
            console.log(`  Hash:  ${u.password.substring(0, 20)}...`);
            console.log('---------------------------');
        });
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};
checkUsers();
