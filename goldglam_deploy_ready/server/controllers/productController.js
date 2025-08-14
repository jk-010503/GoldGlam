const Product = require('../models/Product');

// @desc    Get all products with optional filtering, search, and sorting
// @route   GET /api/products
// @access  Public
exports.getAllProducts = async (req, res) => {
  try {
    const { category, search, sort } = req.query;

    // Build query object
    let query = {};

    if (category && category !== 'all') {
      query.category = category.toLowerCase();
    }

    if (search) {
      query.title = { $regex: search, $options: 'i' }; // Case-insensitive search
    }

    let productQuery = Product.find(query);

    // Apply sorting if provided
    if (sort) {
      productQuery = productQuery.sort(sort); // Example: 'price' or '-price'
    }

    const products = await productQuery;

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      error: 'Server Error: ' + err.message,
    });
  }
};
