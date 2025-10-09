const Product = require('../models/productModel');
const productSchema = require('../validation/productValidation');
const upload = require('../config/multerConfig');
const path = require('path');

// 🟢 Show all products (Marketplace Home)
exports.getMarketplace = async (req, res) => {
  try {
    const products = await Product.find().populate('farmer', 'username city');
    
    res.render('marketplace/market', {
      title: 'Marketplace - KrushiSetu',
      products,
      user: req.session.user || null
    });
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Failed to load marketplace.');
    res.redirect('/');
  }
};

// 🟢 Show Add Product Form (only for farmers)
exports.showAddProduct = (req, res) => {
  if (!req.session.user || req.session.user.role !== 'farmer') {
    req.flash('error_msg', 'Only farmers can add products!');
    return res.redirect('/marketplace');
  }

  res.render('marketplace/addProduct', {
    title: 'Add Product - KrushiSetu',
    user: req.session.user
  });
};

// 🟢 Handle Product Upload
exports.addProduct = async (req, res) => {
  try {
    if (!req.session.user || req.session.user.role !== 'farmer') {
      req.flash('error_msg', 'Unauthorized access!');
      return res.redirect('/marketplace');
    }

    // Validate input using Joi
    const { error } = productSchema.validate(req.body);
    if (error) {
    const messages = error.details.map(err => err.message).join(', ');
    req.flash('error_msg', messages);
    return res.redirect('/marketplace/add');
    }

    const { productName, category, quantity, unit, price, description } = req.body;
    // console.log(req.body);

    // Handle image upload (default image if none)
    const imagePath = req.file
      ? `/uploads/products/${req.file.filename}`
      : '/images/no-image.png';

    const product = new Product({
      farmer: req.session.user._id,
      productName,
      category,
      quantity,
      unit,
      price,
      description,
      image: imagePath
    });

    await product.save();
    req.flash('success_msg', 'Product added successfully!');
    res.redirect('/marketplace');

  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Error adding product. Try again.');
    res.redirect('/marketplace/add');
  }
};

// 🟢 Show Single Product Details
exports.getProductDetails = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('farmer', 'username city');

    if (!product) {
      req.flash('error_msg', 'Product not found!');
      return res.redirect('/marketplace');
    }

    res.render('marketplace/productDetails', {
      title: `${product.productName} - Details`,
      product,
      user: req.session.user || null
    });
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Error loading product details.');
    res.redirect('/marketplace');
  }
};

// 🟢 Add to Cart (for customers)
exports.addToCart = async (req, res) => {
  if (!req.session.user || req.session.user.role !== 'customer') {
    req.flash('error_msg', 'Only customers can add products to cart!');
    return res.redirect('/login');
  }

  const productId = req.params.id;

  // Store cart in session (temporary)
  if (!req.session.cart) req.session.cart = [];

  const alreadyAdded = req.session.cart.find(item => item.id === productId);
  if (!alreadyAdded) {
    req.session.cart.push({ id: productId });
    req.flash('success_msg', 'Product added to cart!');
  } else {
    req.flash('warning_msg', 'Product already in cart.');
  }

  res.redirect('/marketplace');
};
