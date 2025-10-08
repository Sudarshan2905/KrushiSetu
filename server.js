require('dotenv').config();
const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const path = require('path');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const flash = require('connect-flash');
const i18n = require('./config/i18nConfig');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

// 🟢 Database connection
connectDB();

// 🟢 EJS setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('layout', 'includes/boilerplate'); // default layout

// 🟢 Session + Flash setup (7 days persistence)
app.use(session({
  secret: process.env.SESSION_SECRET || 'krushi-secret-key', // use .env for real secret
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/krushisetu',
    ttl: 7 * 24 * 60 * 60 // session expiry (7 days)
  }),
  cookie: {
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
    httpOnly: true,
    secure: false // true only if using HTTPS
  }
}));

app.use(flash());

// 🟢 Global variables for flash messages + logged user
app.use((req, res, next) => {
  res.locals.success_msg = req.flash('success_msg') || [];
  res.locals.error_msg = req.flash('error_msg') || [];
  res.locals.warning_msg = req.flash('warning_msg') || [];
  res.locals.user = req.session.user || null;
  next();
});

// 🟢 Middleware setup
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cookieParser());

// 🟢 Internationalization + static
app.use(i18n.init);
app.use(express.static(path.join(__dirname, 'public')));
app.use(expressLayouts);

// 🟢 Routes
app.use('/', require('./routes/index'));
app.use('/market', require('./routes/market'));
app.use('/news', require('./routes/news'));
app.use('/schemes', require('./routes/schemes'));
app.use('/chat', require('./routes/chat'));
app.use('/', require('./routes/auth')); // login/signup/logout routes

// 🟢 404 page
app.use((req, res) => res.status(404).render('error'));

// 🟢 Server start
app.listen(PORT, () => {
  console.log(`🚜 KrushiSetu running at http://localhost:${PORT}`);
  console.log('MongoDB session storage active 🌱');
});
