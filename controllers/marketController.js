// controllers/marketController.js
const Product = require('../models/productModel');
const fs = require('fs');
const path = require('path');

// Helper: is current user owner of product
function isOwner(req, product) {
  if (!req.session || !req.session.user || !product) return false;
  const sessId = String(req.session.user._id);
  const ownerId = product.farmer && String(product.farmer._id ? product.farmer._id : product.farmer);
  return sessId === ownerId;
}
// =======================================================
// ✅ GET /marketplace (Search + Filter + Sorting)
// =======================================================
exports.getMarketplace = async (req, res) => {
  const { search, category, sort } = req.query;

  let query = {};
  let sortOption = { createdAt: -1 }; // default latest

  // 🔍 Search
  if (search && search.trim() !== '') {
    query.productName = { $regex: search.trim(), $options: 'i' };
  }

  // 🏷 Category filter
  if (category && category !== 'all') {
    query.category = { $regex: `^${category}$`, $options: 'i' };
  }

  // 💰 Sorting
  if (sort === 'low') {
    sortOption = { price: 1 };
  } else if (sort === 'high') {
    sortOption = { price: -1 };
  }

  const products = await Product.find(query)
    .populate('farmer', 'username city')
    .sort(sortOption)
    .lean();

  res.render('marketplace/market', {
    title: 'Marketplace',
    products,
    user: req.session.user || null,
    search: search || '',
    category: category || 'all',
    sort: sort || ''
  });
};

// GET /marketplace/:id
exports.getProductDetails = async (req, res) => {
  const id = req.params.id;
  const product = await Product.findById(id).populate('farmer', 'username city').lean();
  if (!product) {
    req.flash('error_msg', 'Product not found.');
    return res.redirect('/marketplace');
  }

  // determine ownership
  const owner = isOwner(req, product);

  res.render('marketplace/productDetails', {
    title: product.productName,
    product,
    owner // boolean
  });
};

// GET /marketplace/add
exports.showAddProduct = (req, res) => {
  res.render('marketplace/addProduct', { title: 'Add Product', old: {} });
};

// POST /marketplace/add
exports.addProduct = async (req, res) => {
  const { productName, description, category, quantity, unit, price } = req.body;

  // basic server-side validation (you already have Joi but guard here too)
  if (!productName || !price) {
    req.flash('error_msg', 'Product name and price are required.');
    return res.redirect('/marketplace/add');
  }

  const imagePath = req.file ? `/uploads/products/${req.file.filename}` : '/images/default-product.jpg';

  const newProduct = new Product({
    productName,
    description,
    category,
    quantity,
    unit,
    price,
    image: imagePath,
    farmer: req.session.user._id
  });

  await newProduct.save();
  req.flash('success_msg', 'Product added successfully.');
  res.redirect('/marketplace');
};

// GET /marketplace/:id/edit
exports.showEditProduct = async (req, res) => {
  const id = req.params.id;
  const product = await Product.findById(id).lean();
  if (!product) {
    req.flash('error_msg', 'Product not found.');
    return res.redirect('/marketplace');
  }

  // verify owner
  if (!isOwner(req, product)) {
    req.flash('warning_msg', 'You are not authorized to edit this product.');
    return res.redirect(`/marketplace/${id}`);
  }

  res.render('marketplace/editProduct', { title: 'Edit Product', product, old: product });
};

// POST /marketplace/:id/edit
exports.updateProduct = async (req, res) => {
  const id = req.params.id;
  const product = await Product.findById(id);
  if (!product) {
    req.flash('error_msg', 'Product not found.');
    return res.redirect('/marketplace');
  }

  // check ownership
  if (!isOwner(req, product)) {
    req.flash('warning_msg', 'You are not authorized to edit this product.');
    return res.redirect(`/marketplace/${id}`);
  }

  // update fields
  const { productName, description, category, quantity, unit, price } = req.body;
  product.productName = productName || product.productName;
  product.description = description || product.description;
  product.category = category || product.category;
  product.quantity = quantity || product.quantity;
  product.unit = unit || product.unit;
  product.price = price || product.price;

  // handle image replacement (if new image uploaded)
  if (req.file) {
    // delete old image if local and present
    try {
      if (product.image && product.image.startsWith('/uploads/products')) {
        const oldPath = path.join(__dirname, '..', 'public', product.image);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
    } catch (err) {
      console.error('Error deleting old product image:', err);
    }
    product.image = `/uploads/products/${req.file.filename}`;
  }

  await product.save();
  req.flash('success_msg', 'Product updated successfully.');
  res.redirect(`/marketplace/${id}`);
};

// POST /marketplace/:id/delete
exports.deleteProduct = async (req, res) => {
  const id = req.params.id;
  const product = await Product.findById(id);
  if (!product) {
    req.flash('error_msg', 'Product not found.');
    return res.redirect('/marketplace');
  }

  // verify owner
  if (!isOwner(req, product)) {
    req.flash('warning_msg', 'You are not authorized to delete this product.');
    return res.redirect(`/marketplace/${id}`);
  }

  // delete image if stored locally
  try {
    if (product.image && product.image.startsWith('/uploads/products')) {
      const imgPath = path.join(__dirname, '..', 'public', product.image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }
  } catch (err) {
    console.error('Error deleting product image:', err);
  }

  await Product.deleteOne({ _id: id });
  req.flash('success_msg', 'Product deleted successfully.');
  res.redirect('/marketplace');
};

// POST /marketplace/add-to-cart/:id
exports.addToCart = async (req, res) => {
  // existing add to cart logic you likely had — keep it
  // Example: store in session.cart array
  const id = req.params.id;
  const product = await Product.findById(id).lean();
  if (!product) {
    req.flash('error_msg', 'Product not found.');
    return res.redirect('/marketplace');
  }

  // basic cart in session
  if (!req.session.cart) req.session.cart = [];
  req.session.cart.push({ productId: product._id, qty: 1, price: product.price });
  req.flash('success_msg', 'Added to cart.');
  res.redirect('/marketplace');
};
