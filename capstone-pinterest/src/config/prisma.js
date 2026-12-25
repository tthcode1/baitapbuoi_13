const fs = require('fs');
const path = require('path');
const { PrismaClient } = require('@prisma/client');

if (process.env.VERCEL) {
  const tmpDbPath = '/tmp/dev.db';
  const bundledDbPath = path.join(process.cwd(), 'prisma', 'dev.db');
  if (!fs.existsSync(tmpDbPath) && fs.existsSync(bundledDbPath)) {
    fs.copyFileSync(bundledDbPath, tmpDbPath);
  }
  if (!process.env.DATABASE_URL || process.env.DATABASE_URL.startsWith('file:./')) {
    process.env.DATABASE_URL = `file:${tmpDbPath}`;
  }
  if (!process.env.JWT_SECRET) {
    process.env.JWT_SECRET = 'pinterest_capstone_vercel_secret';
  }
}

const prisma = new PrismaClient();

module.exports = prisma;
