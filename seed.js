const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Skill = require('./models/Skill');

dotenv.config();

const skills = [
    {
        skillName: 'Python',
        category: 'General Programming',
        description: 'A versatile language used for backend development, data science, AI/ML, and automation script sequences.'
    },
    {
        skillName: 'JavaScript',
        category: 'Web Development',
        description: 'The core neural engine of the web. Essential for building interactive interfaces and scalable Node.js architectures.'
    },
    {
        skillName: 'Java',
        category: 'Backend Development',
        description: 'Object-oriented language known for its portability, performance, and cross-platform enterprise capabilities.'
    },
    {
        skillName: 'C',
        category: 'Systems Programming',
        description: 'The foundation of modern computing. Used for low-level systems, kernel development, and memory management optimization.'
    },
    {
        skillName: 'Data Structures & Algorithms',
        category: 'Computer Science',
        description: 'The fundamental logic of efficient computation. Covers everything from complexity analysis to advanced tree and graph traversal.'
    }
];

const seedSkills = async () => {
    try {
        await connectDB();

        // Clear existing skills to avoid duplicates during seeding
        await Skill.deleteMany();
        console.log('Existing skills cleared...');

        await Skill.insertMany(skills);
        console.log('Intelligence Matrix Seeded: New Skills Inserted Successfully.');

        process.exit();
    } catch (error) {
        console.error(`Error seeding skills: ${error.message}`);
        process.exit(1);
    }
};

seedSkills();
