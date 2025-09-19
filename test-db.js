const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, 'server', '.env') });

// Import the User model
const User = require('./server/models/user.model');

async function testDatabase() {
  try {
    console.log('Testing database connection...');
    console.log('MONGODB_URI exists:', !!process.env.MONGODB_URI);
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/insposphere');
    console.log('✅ Connected to MongoDB successfully');
    
    // Check if any users exist
    const userCount = await User.countDocuments();
    console.log(`📊 Current user count: ${userCount}`);
    
    // List existing users (without passwords)
    const users = await User.find({}, 'name email createdAt').limit(5);
    console.log('👥 Recent users:');
    users.forEach(user => {
      console.log(`  - ${user.name} (${user.email}) - Created: ${user.createdAt}`);
    });
    
    // Test creating a user
    const testUser = {
      name: 'Database Test User',
      email: 'dbtest@example.com',
      passwordHash: 'hashedpassword123'
    };
    
    // Check if test user already exists
    const existingUser = await User.findOne({ email: testUser.email });
    if (existingUser) {
      console.log('🔄 Test user already exists:', existingUser.name);
    } else {
      const newUser = new User(testUser);
      await newUser.save();
      console.log('✅ Test user created successfully:', newUser.name);
    }
    
    // Final count
    const finalCount = await User.countDocuments();
    console.log(`📈 Final user count: ${finalCount}`);
    
  } catch (error) {
    console.error('❌ Database test failed:', error.message);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
}

testDatabase();