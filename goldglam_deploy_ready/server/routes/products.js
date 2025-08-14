const express = require('express');
const { getAllProducts } = require('../controllers/productController');
const router = express.Router();

/**
 * @route   GET /api/products
 * @desc    Get all products (supports search, category filter, sorting)
 * @query   category (string) - Filter by category: rings, earrings, bangles, necklace
 * @query   search (string)   - Search by product title
 * @query   sort (string)     - Sort field, e.g., price or -price for descending
 * @access  Public
 */
router.get('/', getAllProducts);

module.exports = router;
