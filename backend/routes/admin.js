import express from 'express';
import bcrypt from 'bcryptjs';
import {prisma} from '../prisma.js';
import { addUserSchema, addStoreSchema } from '../validation.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticateToken);
router.use(requireRole(['SYSTEM_ADMIN']));

router.get('/dashboard', async (req, res) => {
  try {
    const totalUsers = await prisma.user.count();
    const totalStores = await prisma.store.count();
    const totalRatings = await prisma.rating.count();

    res.json({ totalUsers, totalStores, totalRatings });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/users', async (req, res) => {
  try {
    const data = addUserSchema.parse(req.body);
    
    const existingUser = await prisma.user.findUnique({ where: { email: data.email } });
    if (existingUser) return res.status(400).json({ error: 'Email already exists' });

    const hashedPassword = await bcrypt.hash(data.password, 10);
    
    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
        address: data.address,
        role: data.role
      }
    });

    res.status(201).json({ id: user.id, name: user.name, email: user.email, role: user.role });
  } catch (error) {
    if (error.errors) return res.status(400).json({ error: error.errors });
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/stores', async (req, res) => {
  try {
    const data = addStoreSchema.parse(req.body);

    const existingOwner = await prisma.user.findUnique({ where: { email: data.ownerEmail } });
    if (existingOwner) return res.status(400).json({ error: 'Owner email already exists' });
    
    const existingStore = await prisma.store.findUnique({ where: { email: data.email } });
    if (existingStore) return res.status(400).json({ error: 'Store email already exists' });

    const hashedOwnerPassword = await bcrypt.hash(data.ownerPassword, 10);

    const result = await prisma.$transaction(async (tx) => {
      const owner = await tx.user.create({
        data: {
          name: data.ownerName,
          email: data.ownerEmail,
          password: hashedOwnerPassword,
          address: data.ownerAddress,
          role: 'STORE_OWNER'
        }
      });

      const store = await tx.store.create({
        data: {
          name: data.name,
          email: data.email,
          address: data.address,
          ownerId: owner.id
        }
      });

      return { store, owner };
    });

    res.status(201).json(result);
  } catch (error) {
    if (error.errors) return res.status(400).json({ error: error.errors });
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/users', async (req, res) => {
  try {
    const { name, email, address, role } = req.query;
    const where = {};
    
    if (name) where.name = { contains: name, mode: 'insensitive' };
    if (email) where.email = { contains: email, mode: 'insensitive' };
    if (address) where.address = { contains: address, mode: 'insensitive' };
    if (role) where.role = role;

    const users = await prisma.user.findMany({
      where,
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        role: true,
        store: { select: { rating: true } }
      }
    });

    // Formatting if user is Store Owner, their rating should be displayed
    const formattedUsers = users.map(u => ({
      ...u,
      storeRating: u.role === 'STORE_OWNER' ? u.store?.rating : undefined,
      store: undefined
    }));

    res.json(formattedUsers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/stores', async (req, res) => {
  try {
    const { name, email, address } = req.query;
    const where = {};
    
    if (name) where.name = { contains: name, mode: 'insensitive' };
    if (email) where.email = { contains: email, mode: 'insensitive' };
    if (address) where.address = { contains: address, mode: 'insensitive' };

    const stores = await prisma.store.findMany({
      where,
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        rating: true
      }
    });

    res.json(stores);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
