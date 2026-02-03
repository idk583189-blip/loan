require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const prisma = new PrismaClient();

async function main() {
  const username = process.env.ADMIN_USERNAME || 'admin';
  const password = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
  const hash = await bcrypt.hash(password, 12);

  const existing = await prisma.adminUser.findUnique({ where: { username } });
  if (existing) {
    console.log('Admin user already exists:', username);
    return;
  }

  await prisma.adminUser.create({ data: { username, passwordHash: hash } });
  console.log('Seeded admin user:', username);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
