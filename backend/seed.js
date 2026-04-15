import 'dotenv/config';
import mongoose from 'mongoose';
import User from './models/User.js';
import Category from './models/Category.js';
import Product from './models/Product.js';
import { connectDB } from './config/db.js';

async function seed() {
  await connectDB();
  const userCount = await User.countDocuments();
  if (userCount === 0) {
    await User.create({ email: 'admin@example.com', password: 'admin123' });
    console.log('Admin user created: admin@example.com / admin123');
  }
  const catCount = await Category.countDocuments();
  if (catCount === 0) {
    await Category.insertMany([
      { name: 'Insurance', slug: 'insurance' },
      { name: 'Investments', slug: 'investments' },
      { name: 'Banking', slug: 'banking' },
    ]);
    console.log('Sample categories created');
  }
  const productCount = await Product.countDocuments();
  if (productCount === 0 && catCount === 0) {
    const cat = await Category.findOne();
    if (cat) {
      await Product.create({
        name: 'Sample Product',
        organizationName: 'Sample Org',
        category: cat._id,
        status: 'Active',
        summary: 'This is a sample product for demonstration.',
        disclaimer: 'This is information only. Please read the full documents.',
      });
      console.log('Sample product created');
    }
  }
  console.log('Seed complete.');
  process.exit(0);
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
