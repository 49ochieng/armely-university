/**
 * Password Migration Script
 * 
 * This script helps migrate from plain text passwords to hashed passwords.
 * It generates password hashes for the demo users that can be used in config/index.js
 * 
 * Usage: cd backend && node migratePasswords.js
 */

require('dotenv').config({ path: '../.env' });
const { hashPassword } = require('./auth/passwordUtils');
const config = require('./config');

async function migratePasswords() {
  console.log('\n==============================================');
  console.log('🔐 Password Migration Script');
  console.log('==============================================\n');

  const users = config.demoUsers;
  const hashedUsers = {};

  console.log('Generating password hashes...\n');

  for (const [username, userData] of Object.entries(users)) {
    if (userData.password) {
      const hash = await hashPassword(userData.password);
      
      hashedUsers[username] = {
        ...userData,
        passwordHash: hash,
      };

      console.log(`✅ ${username}: Hash generated`);
      console.log(`   Plain password: ${userData.password}`);
      console.log(`   Password hash: ${hash}\n`);
    }
  }

  console.log('==============================================');
  console.log('📝 Updated Config Code');
  console.log('==============================================\n');
  console.log('Copy this code to backend/config/index.js:\n');
  console.log('demoUsers: {');

  for (const [username, userData] of Object.entries(hashedUsers)) {
    console.log(`  ${username}: {`);
    console.log(`    username: '${userData.username}',`);
    console.log(`    passwordHash: '${userData.passwordHash}',`);
    console.log(`    role: '${userData.role}',`);
    console.log(`    name: '${userData.name}',`);
    console.log(`    email: '${userData.email}',`);
    console.log(`    avatar: '${userData.avatar}',`);
    console.log(`  },`);
  }

  console.log('},\n');

  console.log('==============================================');
  console.log('⚠️  IMPORTANT NOTES:');
  console.log('==============================================');
  console.log('1. Update backend/config/index.js with the code above');
  console.log('2. Remove the plain "password" field from each user');
  console.log('3. Keep the "passwordHash" field instead');
  console.log('4. Restart the backend server');
  console.log('5. Test login with the same credentials');
  console.log('==============================================\n');
}

// Run migration
migratePasswords()
  .then(() => {
    console.log('✅ Migration complete!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  });
