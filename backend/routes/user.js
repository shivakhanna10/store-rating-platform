import express from 'express';
import { prisma } from '../prisma.js';
import { ratingSchema } from '../validation.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticateToken);
router.use(requireRole(['NORMAL']));

router.get('/stores', async (req, res) => {
  try {
    const { search } = req.query;
    const userId = req.user.id;

    const where = search ? {
      OR: [
        { name: { contains: search, mode: 'insensitive' } },
        { address: { contains: search, mode: 'insensitive' } }
      ]
    } : {};

    const stores = await prisma.store.findMany({
      where,
      include: {
        ratings: {
          where: { userId }
        }
      }
    });

    const formattedStores = stores.map(s => ({
      id: s.id,
      name: s.name,
      address: s.address,
      overallRating: s.rating,
      userRating: s.ratings.length > 0 ? s.ratings[0].value : null
    }));

    res.json(formattedStores);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/stores/:id/rating', async (req, res) => {
  try {
    const { id: storeId } = req.params;
    const { value } = ratingSchema.parse(req.body);
    const userId = req.user.id;

    const store = await prisma.store.findUnique({ where: { id: storeId } });
    if (!store) return res.status(404).json({ error: 'Store not found' });

    // Upsert rating
    const existingRating = await prisma.rating.findUnique({
      where: { userId_storeId: { userId, storeId } }
    });

    if (existingRating) {
      await prisma.rating.update({
        where: { id: existingRating.id },
        data: { value }
      });
    } else {
      await prisma.rating.create({
        data: { value, userId, storeId }
      });
    }

    // Update store average rating
    const agg = await prisma.rating.aggregate({
      where: { storeId },
      _avg: { value: true }
    });

    await prisma.store.update({
      where: { id: storeId },
      data: { rating: agg._avg.value || 0 }
    });

    res.json({ message: 'Rating submitted successfully' });
  } catch (error) {
    if (error.errors) return res.status(400).json({ error: error.errors });
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
