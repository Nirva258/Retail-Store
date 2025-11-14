const { PrismaClient } = require('../prisma/src/generated/prisma');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('Checking if database needs seeding...');

  // Check if admin user exists
  const adminExists = await prisma.user.findUnique({
    where: { email: 'admin@example.com' }
  });

  if (adminExists) {
    console.log('Database already seeded. Skipping...');
    await prisma.$disconnect();
    return;
  }

  console.log('Database is empty. Starting seed...');
  
  // Import and run the main seed function
  const seedModule = require('./seed.js');
  
  // The seed.js file runs main() automatically, so we just need to wait
  // But since it's async, we'll wait a bit for it to complete
  await new Promise(resolve => setTimeout(resolve, 2000));
}

main()
  .catch((e) => {
    console.error('Error checking seed status:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


