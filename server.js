require('dotenv').config();
const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const path = require('path');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const flash = require('connect-flash');
const langMiddleware = require('./middleware/i18n');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

// 🟢 Connect to MongoDB
connectDB();

// 🟢 EJS + Layout Setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('layout', 'layouts/boilerplate'); // default layout

// 🟢 Session + Flash Messages (stored in MongoDB)
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'krushi-secret-key', // secure this in .env
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/krushisetu',
      ttl: 7 * 24 * 60 * 60 // session expiry = 7 days
    }),
    cookie: {
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      httpOnly: true,
      secure: false // change to true when using HTTPS
    }
  })
);

app.use(flash());

// 🟢 Middleware to make flash + user data available in all EJS views
app.use((req, res, next) => {
  res.locals.success_msg = req.flash('success_msg') || [];
  res.locals.error_msg = req.flash('error_msg') || [];
  res.locals.warning_msg = req.flash('warning_msg') || [];
  res.locals.user = req.session.user || null;
  next();
});

// 🟢 Parsers and Cookie setup
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cookieParser());

// 🟢 i18n (Multilanguage) + Static files + Layouts
app.use(langMiddleware);
app.use(express.static(path.join(__dirname, 'public')));
app.use(expressLayouts); // moved above routes ✅

// 🟢 Routes
app.use('/', require('./routes/index'));
app.use('/marketplace', require('./routes/marketRoutes'));
app.use('/news', require('./routes/news'));
app.use('/schemes', require('./routes/schemes'));
app.use('/chat', require('./routes/chat'));
app.use('/', require('./routes/auth')); // login/signup/logout routes

// 🟢 404 (Not Found)
app.use((req, res) => {
  res.status(404).render('error', { title: 'Page Not Found - KrushiSetu' });
});

// 🟢 Start Server
app.listen(PORT, () => {
  console.log(`🚜 KrushiSetu running at http://localhost:${PORT}`);
  console.log('🌱 MongoDB + Session store active and healthy');
});
