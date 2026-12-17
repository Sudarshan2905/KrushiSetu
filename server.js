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
const methodOverride = require('method-override');


// ==============================
// EXPRESS APP
// ==============================

const app = express();


// ==============================
// HTTP SERVER FOR SOCKET.IO
// ==============================

const http = require('http');
const server = http.createServer(app);


// ==============================
// SOCKET.IO
// ==============================

const { Server } = require('socket.io');

const io = new Server(server);


// ==============================
// SOCKET FILE
// ==============================

require('./sockets/chatSocket')(io);


// ==============================
// PORT
// ==============================

const PORT = process.env.PORT || 3000;

app.set("trust proxy", 1);

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: process.env.NODE_ENV === "production",
        httpOnly: true,
        sameSite: "lax"
    }
}));

// ==============================
// CONNECT DATABASE
// ==============================

connectDB();


// -----------------------------
// EJS + Layout Setup
// -----------------------------

app.set('view engine', 'ejs');

app.set('views', path.join(__dirname, 'views'));

app.set('layout', 'layouts/boilerplate');


// -----------------------------
// Method Override
// -----------------------------

app.use(methodOverride('_method'));


// -----------------------------
// Static files
// -----------------------------

app.use(express.static(path.join(__dirname, 'public')));


// -----------------------------
// Parsers and cookies
// -----------------------------

app.use(bodyParser.urlencoded({ extended: false }));

app.use(bodyParser.json());

app.use(cookieParser());


// -----------------------------
// Session
// -----------------------------

app.use(
  session({
    secret: process.env.SESSION_SECRET || 'krushi-secret-key',

    resave: false,

    saveUninitialized: false,

    store: MongoStore.create({
      mongoUrl:
        process.env.MONGO_URI ||
        'mongodb://127.0.0.1:27017/krushisetu',

      ttl: 7 * 24 * 60 * 60
    }),

    cookie: {
      maxAge: 7 * 24 * 60 * 60 * 1000,

      httpOnly: true,

      secure: false
    }
  })
);


// -----------------------------
// Flash messages
// -----------------------------

app.use(flash());


// -----------------------------
// i18n middleware
// -----------------------------

app.use(langMiddleware);


// -----------------------------
// FORCE LANGUAGE SELECTION
// -----------------------------

app.use((req, res, next) => {

  const publicPaths = [
    '/select-language',
    '/set-language',
    '/login',
    '/signup'
  ];

  const isPublic = publicPaths.some(path =>
    req.path.startsWith(path)
  );

  if (!req.session.language && !isPublic) {
    return res.redirect('/select-language');
  }

  next();

});


// -----------------------------
// Global Template Variables
// -----------------------------

app.use((req, res, next) => {

  res.locals.success_msg =
    req.flash('success_msg') || [];

  res.locals.error_msg =
    req.flash('error_msg') || [];

  res.locals.warning_msg =
    req.flash('warning_msg') || [];

  res.locals.user =
    req.session.user || null;

  res.locals.username =
    req.session.user
      ? req.session.user.username
      : null;

  res.locals.role =
    req.session.user
      ? req.session.user.role
      : null;

  next();

});


// -----------------------------
// Layouts
// -----------------------------

app.use(expressLayouts);


// -----------------------------
// ROUTES
// -----------------------------



app.use('/', require('./routes/index'));

app.use('/marketplace', require('./routes/marketRoutes'));

app.use('/insights', require('./routes/insightsRoutes'));

const weatherRoutes = require('./routes/weatherRoutes');

app.use('/insights/weather', weatherRoutes);

const marketPriceRoutes =
  require("./routes/marketPriceRoutes");

app.use(
  "/insights/market-prices",
  marketPriceRoutes
);

app.use(
  "/insights/news",
  require("./routes/newsRoutes")
);

const sideBusinessRoutes =
  require("./routes/sideBusinessRoutes");

app.use("/side-business", sideBusinessRoutes);



// ==============================
// KISANTALK CHAT ROUTE
// ==============================

app.use('/chat', require('./routes/chatRoutes'));




// -----------------------------
// Auth + Language + Feedback
// -----------------------------

app.use('/', require('./routes/auth'));

app.use('/', require('./routes/languageRoutes'));

app.use('/', require('./routes/feedbackRoutes'));


// -----------------------------
// 404 Page
// -----------------------------

app.use((req, res) => {

  res.status(404).render('error', {
    title: 'Page Not Found - KrushiSetu',

    message: 'Page not found'
  });

});


// -----------------------------
// Global Error Handler
// -----------------------------

app.use((err, req, res, next) => {

  console.error(
    'Unhandled error:',
    err && (err.stack || err)
  );

  if (res.headersSent) {
    return next(err);
  }

  res.status(500).render('error', {

    title: 'Server Error - KrushiSetu',

    message:
      process.env.NODE_ENV === 'production'
        ? 'Something went wrong. Please try again later.'
        : (err.message || 'Server Error')

  });

});


// ==============================
// START SERVER
// ==============================

server.listen(PORT, () => {

  console.log(
    `🚜 KrushiSetu running at http://localhost:${PORT}`
  );

});