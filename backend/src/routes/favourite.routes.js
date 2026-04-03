const express = require('express');
const {
  getFavourites,
  addFavourite,
  removeFavourite,
} = require('../controllers/favourite.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

// All favourite routes require authentication
router.use(protect);

router.get('/', getFavourites);
router.post('/:propertyId', addFavourite);
router.delete('/:propertyId', removeFavourite);

module.exports = router;