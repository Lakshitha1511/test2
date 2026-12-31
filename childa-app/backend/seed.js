require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Child = require('./models/Child');
const Immunization = require('./models/Immunization');
const GrowthRecord = require('./models/GrowthRecord');
const ActivityLog = require('./models/ActivityLog');
const Appointment = require('./models/Appointment');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/childa';

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB for seeding...');

  let user = await User.findOne({ email: 'demo@childa.app' });
  if (!user) {
    user = await User.create({
      name: 'Demo Parent',
      email: 'demo@childa.app',
      password: 'password123',
      role: 'parent',
    });
  }

  const existingChildren = await Child.countDocuments({ parent: user._id });
  if (existingChildren > 0) {
    console.log('Demo data already exists. Skipping.');
    await mongoose.disconnect();
    return;
  }

  const child = await Child.create({
    parent: user._id,
    name: 'Aarav Sharma',
    dateOfBirth: new Date('2023-05-14'),
    gender: 'Male',
    bloodGroup: 'O+',
    allergies: ['Peanuts'],
    notes: 'Loves picture books and outdoor play.',
  });

  await Immunization.insertMany([
    {
      parent: user._id,
      child: child._id,
      vaccineName: 'MMR',
      dose: 'Dose 1',
      dueDate: new Date('2024-05-14'),
      administeredDate: new Date('2024-05-16'),
      status: 'Completed',
      provider: 'City Pediatrics',
    },
    {
      parent: user._id,
      child: child._id,
      vaccineName: 'DTaP Booster',
      dose: 'Booster 1',
      dueDate: new Date('2027-01-20'),
      status: 'Scheduled',
      provider: 'City Pediatrics',
    },
  ]);

  await GrowthRecord.insertMany([
    { parent: user._id, child: child._id, date: new Date('2026-06-01'), heightCm: 92, weightKg: 13.8, headCircumferenceCm: 48.5 },
    { parent: user._id, child: child._id, date: new Date('2026-12-01'), heightCm: 96.5, weightKg: 15.1, headCircumferenceCm: 49.2 },
  ]);

  await ActivityLog.insertMany([
    { parent: user._id, child: child._id, category: 'Learning', title: 'Alphabet flashcard reading', description: 'Identified 20 letters with ease.', durationMinutes: 25 },
    { parent: user._id, child: child._id, category: 'Nutrition', title: 'Balanced breakfast', description: 'Oatmeal, banana, and warm milk.', durationMinutes: 20 },
  ]);

  await Appointment.create({
    parent: user._id,
    child: child._id,
    title: 'Annual Wellness Checkup',
    doctor: 'Dr. Meera Nair',
    location: 'Sunshine Children Clinic',
    date: new Date('2027-01-20T10:30:00'),
    status: 'Upcoming',
  });

  console.log('Seed completed! Demo login: demo@childa.app / password123');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
