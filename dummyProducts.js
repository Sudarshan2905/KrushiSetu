// seedProducts.js
const mongoose = require('mongoose');
const Product = require('./models/productModel'); // adjust path if needed

// 🔹 Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/krushisetu', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB connected!'))
.catch(err => console.error('MongoDB connection error:', err));

// 🔹 Replace these with actual farmer user IDs from your DB
const farmerIds = [
  '6501f8a2e4b0c11111111111',
  '6501f8a2e4b0c22222222222',
  '6501f8a2e4b0c33333333333'
];

// 🔹 Dummy Products
const products = [
  { productName: "Tomato", category: "Vegetables", quantity: 50, unit: "kg", price: 40, description: "Fresh red tomatoes grown organically.", image: "/images/products/tomato.jpg", farmer: farmerIds[0] },
  { productName: "Potato", category: "Vegetables", quantity: 100, unit: "kg", price: 25, description: "Clean and healthy potatoes.", image: "/images/products/potato.jpg", farmer: farmerIds[0] },
  { productName: "Onion", category: "Vegetables", quantity: 80, unit: "kg", price: 30, description: "Freshly harvested onions.", image: "/images/products/onion.jpg", farmer: farmerIds[1] },
  { productName: "Carrot", category: "Vegetables", quantity: 40, unit: "kg", price: 50, description: "Orange and juicy carrots.", image: "/images/products/carrot.jpg", farmer: farmerIds[1] },
  { productName: "Apple", category: "Fruits", quantity: 30, unit: "kg", price: 120, description: "Red and sweet apples.", image: "/images/products/apple.jpg", farmer: farmerIds[2] },
  { productName: "Banana", category: "Fruits", quantity: 60, unit: "kg", price: 35, description: "Fresh yellow bananas.", image: "/images/products/banana.jpg", farmer: farmerIds[2] },
  { productName: "Mango", category: "Fruits", quantity: 50, unit: "kg", price: 100, description: "Ripe Alphonso mangoes.", image: "/images/products/mango.jpg", farmer: farmerIds[0] },
  { productName: "Wheat", category: "Grains", quantity: 200, unit: "kg", price: 20, description: "High-quality wheat grains.", image: "/images/products/wheat.jpg", farmer: farmerIds[0] },
  { productName: "Rice", category: "Grains", quantity: 150, unit: "kg", price: 45, description: "Premium basmati rice.", image: "/images/products/rice.jpg", farmer: farmerIds[1] },
  { productName: "Chili", category: "Spices", quantity: 20, unit: "kg", price: 150, description: "Red hot chili powder.", image: "/images/products/chili.jpg", farmer: farmerIds[1] },
  { productName: "Coriander", category: "Spices", quantity: 15, unit: "kg", price: 120, description: "Fresh coriander seeds.", image: "/images/products/coriander.jpg", farmer: farmerIds[2] },
  { productName: "Ginger", category: "Vegetables", quantity: 25, unit: "kg", price: 200, description: "Fresh ginger roots.", image: "/images/products/ginger.jpg", farmer: farmerIds[2] },
  { productName: "Garlic", category: "Vegetables", quantity: 30, unit: "kg", price: 180, description: "White garlic bulbs.", image: "/images/products/garlic.jpg", farmer: farmerIds[0] },
  { productName: "Green Beans", category: "Vegetables", quantity: 40, unit: "kg", price: 60, description: "Fresh green beans.", image: "/images/products/greenbeans.jpg", farmer: farmerIds[0] },
  { productName: "Strawberry", category: "Fruits", quantity: 20, unit: "kg", price: 250, description: "Sweet red strawberries.", image: "/images/products/strawberry.jpg", farmer: farmerIds[1] },
  { productName: "Cabbage", category: "Vegetables", quantity: 35, unit: "kg", price: 40, description: "Green cabbage heads.", image: "/images/products/cabbage.jpg", farmer: farmerIds[1] },
  { productName: "Spinach", category: "Vegetables", quantity: 25, unit: "kg", price: 30, description: "Fresh green spinach leaves.", image: "/images/products/spinach.jpg", farmer: farmerIds[2] },
  { productName: "Orange", category: "Fruits", quantity: 40, unit: "kg", price: 80, description: "Juicy sweet oranges.", image: "/images/products/orange.jpg", farmer: farmerIds[2] },
  { productName: "Peas", category: "Vegetables", quantity: 50, unit: "kg", price: 70, description: "Fresh green peas.", image: "/images/products/peas.jpg", farmer: farmerIds[0] },
  { productName: "Cauliflower", category: "Vegetables", quantity: 30, unit: "kg", price: 50, description: "White cauliflower heads.", image: "/images/products/cauliflower.jpg", farmer: farmerIds[0] }
];

// 🔹 Seed function
async function seedProducts() {
  try {
    await Product.deleteMany({}); // Clear existing products
    await Product.insertMany(products); // Add dummy products
    console.log('✅ 20 dummy products added successfully!');
    mongoose.disconnect();
  } catch (err) {
    console.error('❌ Error seeding products:', err);
    mongoose.disconnect();
  }
}

seedProducts();
