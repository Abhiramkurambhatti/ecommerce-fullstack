const express = require('express');
const router = express.Router();
const { getAllProducts, getProductById, getFeaturedProducts, getNewArrivals } = require('../controllers/productsController');

router.get('/', getAllProducts);
router.get('/featured', getFeaturedProducts);
router.get('/new-arrivals', getNewArrivals);
router.get('/:id', getProductById);

module.exports = router;