const User = require('../models/User');
// We don't need to import bcrypt here because the User model already has a pre-save hook that hashes the password automatically before saving to the database.

const createDefaultAdmin = async () => {
  try {
    const adminEmail = 'admin_electroStore@gmail.com';

    // 1. Check if an admin with this email already exists
    const adminExists = await User.findOne({ email: adminEmail });

    // 2. If the admin does not exist, create one
    if (!adminExists) {
      await User.create({
        name: 'admin',
        email: adminEmail,
        password: '#@Electrostore#@', // The pre('save') hook in User model will hash this automatically
        role: 'admin',
      });
      console.log('Default Admin Account created successfully.');
    } else {
      // 3. If admin exists, skip creation
      console.log('Default Admin already exists, skipping creation.');
    }
  } catch (error) {
    console.error('Error creating default admin:', error.message);
  }
};

module.exports = createDefaultAdmin;
