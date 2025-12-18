const express = require('express');
const db = require('../database');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Get all favorites for logged-in user
router.get('/', (req, res) => {
  const userId = req.user.id;

  db.all(
    'SELECT * FROM favorites WHERE user_id = ? ORDER BY created_at DESC',
    [userId],
    (err, favorites) => {
      if (err) {
        console.error('Error fetching favorites:', err.message);
        return res.status(500).json({ error: 'Error fetching favorites' });
      }

      res.json({
        favorites: favorites.map(fav => ({
          id: fav.id,
          productId: fav.product_id,
          createdAt: fav.created_at
        }))
      });
    }
  );
});

// Add a product to favorites
router.post('/', (req, res) => {
  const userId = req.user.id;
  const { productId } = req.body;

  if (!productId) {
    return res.status(400).json({ error: 'Product ID is required' });
  }

  db.run(
    'INSERT INTO favorites (user_id, product_id) VALUES (?, ?)',
    [userId, productId],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(409).json({ error: 'Product already in favorites' });
        }
        console.error('Error adding favorite:', err.message);
        return res.status(500).json({ error: 'Error adding favorite' });
      }

      res.status(201).json({
        message: 'Product added to favorites',
        favorite: {
          id: this.lastID,
          productId,
          userId
        }
      });
    }
  );
});

// Remove a product from favorites by product ID
router.delete('/:productId', (req, res) => {
  const userId = req.user.id;
  const { productId } = req.params;

  db.run(
    'DELETE FROM favorites WHERE user_id = ? AND product_id = ?',
    [userId, productId],
    function(err) {
      if (err) {
        console.error('Error deleting favorite:', err.message);
        return res.status(500).json({ error: 'Error deleting favorite' });
      }

      if (this.changes === 0) {
        return res.status(404).json({ error: 'Favorite not found' });
      }

      res.json({ message: 'Product removed from favorites' });
    }
  );
});

// Check if a product is in favorites
router.get('/check/:productId', (req, res) => {
  const userId = req.user.id;
  const { productId } = req.params;

  db.get(
    'SELECT id FROM favorites WHERE user_id = ? AND product_id = ?',
    [userId, productId],
    (err, favorite) => {
      if (err) {
        console.error('Error checking favorite:', err.message);
        return res.status(500).json({ error: 'Error checking favorite' });
      }

      res.json({ isFavorite: !!favorite });
    }
  );
});

module.exports = router;
