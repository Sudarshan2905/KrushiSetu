const express = require('express');
const router = express.Router();
const marketController = require('../controllers/marketController');
const upload = require('../config/multerConfig');

// Marketplace home (show all products)
router.get('/', marketController.getMarketplace);

// Add product form (GET)
router.get('/add', marketController.showAddProduct);

// Add product (POST)
router.post('/add', upload.single('image'), marketController.addProduct);

// Product Details
router.get('/:id', marketController.getProductDetails);

// Add to Cart
router.post('/add-to-cart/:id', marketController.addToCart);


module.exports = router;
