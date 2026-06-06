import express from 'express';
import { prisma } from '../prisma.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticateToken);
router.use(requireRole(['STORE_OWNER']));

router.get('/dashboard', async (req, res) => {
  try {
    const ownerId = req.user.id;

    const store = await prisma.store.findUnique({
      where: { ownerId },
      include: {
        ratings: {
          include: {
            user: {
              select: { id: true, name: true, email: true }
            }
          }
        }
      }
    });

    if (!store) {
      return res.status(404).json({ error: 'Store not found for this owner' });
    }

    const ratingsList = store.ratings.map(r => ({
      ratingId: r.id,
      value: r.value,
      user: r.user
    }));

    res.json({
      storeId: store.id,
      storeName: store.name,
      averageRating: store.rating,
      ratings: ratingsList
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
