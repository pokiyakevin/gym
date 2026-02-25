const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Program = require('./models/Program');
const Trainer = require('./models/Trainer');
const Schedule = require('./models/Schedule');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

dotenv.config();

const mongooseConnect = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected for Seeding');
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

const seedData = async () => {
  await mongooseConnect();

  try {
    // Clear existing data
    await Program.deleteMany();
    await Trainer.deleteMany();
    await Schedule.deleteMany();
    await User.deleteMany();

    console.log('Cleared existing data...');

    // Create Admin User
    await User.create({
      name: 'Admin',
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin'
    });
    console.log('Admin user created (admin@example.com / password123)');
    const userCount = await User.countDocuments();
    console.log(`Total users in database: ${userCount}`);

    // Trainers
    const trainers = await Trainer.insertMany([
      {
        name: 'Alex "The Rock" Johnson',
        email: 'alex@beastmode.com',
        specialization: ['Bodybuilding', 'Strength Training'],
        experience: 10,
        bio: 'Former Mr. Olympia competitor specializing in hypertrophy.',
        image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1974',
        rating: 4.9
      },
      {
        name: 'Sarah Connor',
        email: 'sarah@beastmode.com',
        specialization: ['HIIT', 'CrossFit'],
        experience: 8,
        bio: 'Certified CrossFit L3 Trainer. Limitless energy.',
        image: 'https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?q=80&w=1974',
        rating: 4.8
      }
    ]);
    console.log('Trainers created...');

    // Programs
    const programs = await Program.insertMany([
      {
        title: 'Hypertrophy Master',
        description: 'Maximize muscle growth with this advanced lifting program.',
        level: 'Advanced',
        duration: 90, // minutes
        calories: 600,
        category: 'Bodybuilding',
        trainer: trainers[0]._id,
        image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070',
        benefits: ['Muscle Gain', 'Strength'],
        equipment: ['Barbell', 'Dumbbells'],
        price: 0
      },
      {
        title: 'HIIT Burner',
        description: 'High intensity interval training to shred fat.',
        level: 'Intermediate',
        duration: 45,
        calories: 500,
        category: 'HIIT',
        trainer: trainers[1]._id,
        image: 'https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=2070',
        benefits: ['Fat Loss', 'Endurance'],
        equipment: ['Kettlebells'],
        price: 0
      }
    ]);
    console.log('Programs created...');

    // Schedules (Next 7 days)
    const today = new Date();
    const schedulesData = [];
    
    // Create a schedule for each day of the week
    for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        
        // Add a morning class
        schedulesData.push({
            program: programs[1]._id, // HIIT
            trainer: trainers[1]._id,
            date: date,
            startTime: '07:00 AM',
            endTime: '07:45 AM',
            capacity: 20,
            room: 'Studio A'
        });

        // Add an evening class
        schedulesData.push({
            program: programs[0]._id, // Hypertrophy
            trainer: trainers[0]._id,
            date: date,
            startTime: '06:00 PM',
            endTime: '07:30 PM',
            capacity: 15,
            room: 'Weight Room'
        });
    }

    await Schedule.insertMany(schedulesData);
    console.log('Schedules created...');

    console.log('Data Seeding Complete!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
