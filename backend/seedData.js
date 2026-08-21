require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/db');

connectDB();

const importData = async () => {
  try {
    await User.deleteMany();
    await Product.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('123456', salt);

    const createdUsers = await User.insertMany([
      { name: 'Admin User', email: 'admin@example.com', password: hashedPassword, role: 'admin' },
      { name: 'Seller User', email: 'seller@example.com', password: hashedPassword, role: 'seller' },
      { name: 'Buyer User', email: 'buyer@example.com', password: hashedPassword, role: 'buyer' }
    ]);

    const sellerUser = createdUsers[1]._id;

    await Product.insertMany([
      { title: 'AirPods Pro', description: 'Wireless earbuds', price: 20000, category: 'Audio', image: 'https://images.unsplash.com/photo-1606220588913-b3aecb49204b', stock: 10, seller: sellerUser },
      { title: 'MacBook Air M2', description: 'Laptop', price: 110000, category: 'Computers', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8', stock: 5, seller: sellerUser },
      { title: 'iPhone 14', description: 'Smartphone', price: 70000, category: 'Phones', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5', stock: 15, seller: sellerUser }
    ]);

    console.log('Data Imported successfully! Test accounts: admin@example.com, seller@example.com, buyer@example.com (Password: 123456)');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
