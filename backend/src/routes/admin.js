const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth');

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'Username and password required' });
  const admin = await prisma.adminUser.findUnique({ where: { username } });
  if (!admin) return res.status(401).json({ message: 'Invalid credentials' });
  const valid = await bcrypt.compare(password, admin.passwordHash);
  if (!valid) return res.status(401).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ sub: admin.id, role: 'admin' }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '2h' });
  res.json({ token });
});

router.get('/applications', auth, async (req, res) => {
  const q = req.query.q || '';
  const apps = await prisma.application.findMany({
    where: {
      OR: [
        { firstName: { contains: q, mode: 'insensitive' } },
        { lastName: { contains: q, mode: 'insensitive' } },
        { email: { contains: q, mode: 'insensitive' } }
      ]
    },
    orderBy: { createdAt: 'desc' }
  });
  res.json(apps);
});

router.patch('/applications/:id', auth, async (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;
  const updated = await prisma.application.update({ where: { id }, data: { status } });
  res.json(updated);
});

module.exports = router;