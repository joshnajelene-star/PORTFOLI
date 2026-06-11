require('dotenv').config();
const express    = require('express');
const cors       = require('cors');
const mongoose   = require('mongoose');
const rateLimit  = require('express-rate-limit');
const path       = require('path');

const contactRouter = require('./routes/contact');
const ratingRouter  = require('./routes/rating');

const app  = express();
const PORT = process.env.PORT || 5000;

/* ─── Middleware ─── */
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// CORS — allow your frontend
app.use(cors({
  origin: [
    process.env.FRONTEND_URL || 'http://localhost:3000',
    'http://localhost:5500',   // Live Server default
    'http://127.0.0.1:5500'
  ],
  credentials: true
}));

// Rate limiting — prevent spam
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 20,
  message: { error: 'Too many requests, please try again later.' }
});
app.use('/api/', limiter);

/* ─── Serve Frontend (production) ─── */
// When deployed, backend serves the frontend too
app.use(express.static(path.join(__dirname, '../frontend')));

/* ─── API Routes ─── */
app.use('/api/contact', contactRouter);
app.use('/api/rating',  ratingRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Catch-all: serve index.html for any non-API route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

/* ─── DB + Start ─── */
const startServer = async () => {
  try {
    if (process.env.MONGO_URI) {
      await mongoose.connect(process.env.MONGO_URI);
      console.log('✅  MongoDB connected');
    } else {
      console.warn('⚠️   MONGO_URI not set — DB features disabled');
    }

    app.listen(PORT, () => {
      console.log(`🚀  Server running on http://localhost:${PORT}`);
      console.log(`📁  Frontend at http://localhost:${PORT}/`);
    });

  } catch (err) {
    console.error('❌  Failed to start:', err.message);
    process.exit(1);
  }
};

startServer();
