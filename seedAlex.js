const mongoose = require('mongoose');
const User = require('./models/User');
const Skill = require('./models/Skill');
const Test = require('./models/Test');
const dotenv = require('dotenv');

dotenv.config();

const seedAlex = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        // 1. Create or Find Alex
        let alex = await User.findOne({ email: 'alex@skillgauge.ai' });
        if (!alex) {
            alex = await User.create({
                name: 'Alex Mercer',
                email: 'alex@skillgauge.ai',
                password: 'password123',
                role: 'user'
            });
            console.log('Alex Mercer created.');
        }

        // 2. Ensure Skills exist (for tests)
        let python = await Skill.findOne({ skillName: 'Python' });
        if (!python) python = await Skill.create({ skillName: 'Python', category: 'Programming', description: 'Sample' });

        let js = await Skill.findOne({ skillName: 'JavaScript' });
        if (!js) js = await Skill.create({ skillName: 'JavaScript', category: 'Programming', description: 'Sample' });

        // 3. Add sample tests for Alex if he has none
        const testCount = await Test.countDocuments({ userId: alex._id });
        if (testCount === 0) {
            const dummyId = new mongoose.Types.ObjectId();
            await Test.create([
                {
                    userId: alex._id,
                    skill: python._id,
                    difficulty: 'Beginner',
                    score: 84,
                    questions: [{ _id: dummyId, questionText: 'Dummy', options: ['A'], correctAnswer: 'A' }],
                    answers: [{ questionId: dummyId, userAnswer: 'A' }],
                    status: 'completed'
                },
                {
                    userId: alex._id,
                    skill: js._id,
                    difficulty: 'Beginner',
                    score: 72,
                    questions: [{ _id: dummyId, questionText: 'Dummy', options: ['A'], correctAnswer: 'A' }],
                    answers: [{ questionId: dummyId, userAnswer: 'A' }],
                    status: 'completed'
                }
            ]);
            console.log('Sample tests added for Alex.');
        }

        console.log('Seeding complete for Alex Mercer.');
        process.exit();
    } catch (error) {
        console.error('Error seeding Alex:', error);
        process.exit(1);
    }
};

seedAlex();
