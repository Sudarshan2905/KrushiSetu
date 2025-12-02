// routes/marketRoutes.js
const express = require('express');
const router = express.Router();

// --- safe requires with helpful console messages ---
let marketController;
let asyncHandler;
let upload;
let authMiddleware;
let validateObjectId;

try {
  marketController = require('../controllers/marketController');
} catch (err) {
  console.error('✖ Failed to load controllers/marketController.js ->', err.message);
  throw err;
}

try {
  asyncHandler = require('../utils/asyncHandler');
} catch (err) {
  console.warn('⚠ Warning: utils/asyncHandler.js not found. Using simple passthrough wrapper.');
  asyncHandler = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
}

try {
  upload = require('../config/multerConfig'); // expected to export multer instance
} catch (err) {
  console.warn('⚠ Warning: config/multerConfig.js not found. Using noop upload fallback.');
  upload = { single: () => (req, res, next) => next() };
}

try {
  authMiddleware = require('../middleware/authMiddleware');
} catch (err) {
  console.warn('⚠ Warning: middleware/authMiddleware.js not found. Using no-op auth fallback (DEV ONLY).');
  authMiddleware = {
    ensureAuthenticated: (req, res, next) => next(),
    ensureFarmer: (req, res, next) => next(),
    ensureCustomer: (req, res, next) => next()
  };
}

try {
  validateObjectId = require('../utils/validateObjectId');
} catch (err) {
  // optional helper — not fatal
  validateObjectId = (req, res, next) => next();
}

// --- quick sanity: ensure controller exports exist (throws early with clear message) ---
const expectedControllerFns = [
  'getMarketplace',
  'getProductDetails',
  'showAddProduct',
  'addProduct',
  'showEditProduct',
  'updateProduct',
  'deleteProduct',
  'addToCart'
];

for (const fnName of expectedControllerFns) {
  if (typeof marketController[fnName] !== 'function') {
    throw new Error(`controllers/marketController.js missing export: "${fnName}". Expected exports.${fnName} = async (...) => {...}`);
  }
}

// --- destructure auth helpers safely ---
const {
  ensureAuthenticated = (r, s, n) => n(),
  ensureFarmer = (r, s, n) => n(),
  ensureCustomer = (r, s, n) => n()
} = authMiddleware;

// ------------------------------------------------------------------
// ROUTES - IMPORTANT: define specific routes BEFORE the generic '/:id'
// ------------------------------------------------------------------

// Marketplace home (public)
router.get('/', asyncHandler(marketController.getMarketplace));

// Add product form (GET) - farmer only
router.get('/add', ensureAuthenticated, ensureFarmer, asyncHandler(marketController.showAddProduct));

// Add product (POST) - farmer only
router.post(
  '/add',
  ensureAuthenticated,
  ensureFarmer,
  upload && typeof upload.single === 'function' ? upload.single('image') : (req, res, next) => next(),
  asyncHandler(marketController.addProduct)
);

// ---------- Specific item routes (must be before the generic :id) ----------

// Edit product (GET) - only owner farmer
router.get('/:id/edit', ensureAuthenticated, ensureFarmer, validateObjectId, asyncHandler(marketController.showEditProduct));

// Update product (POST) - only owner farmer (allow image replace)
router.put(
  '/:id/edit',
  ensureAuthenticated,
  ensureFarmer,
  validateObjectId,
  upload && typeof upload.single === 'function' ? upload.single('image') : (req, res, next) => next(),
  asyncHandler(marketController.updateProduct)
);

// Delete product - only owner farmer
router.post('/:id/delete', ensureAuthenticated, ensureFarmer, validateObjectId, asyncHandler(marketController.deleteProduct));

// Add to Cart - customer only
router.post('/add-to-cart/:id', ensureAuthenticated, ensureCustomer, validateObjectId, asyncHandler(marketController.addToCart));

// ---------- Generic product details (LAST) ----------
router.get('/:id', validateObjectId, asyncHandler(marketController.getProductDetails));

module.exports = router;
