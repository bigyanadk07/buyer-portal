const express = require('express');
const { getProperties } = require('../controllers/property.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', protect, getProperties);

module.exports = router;