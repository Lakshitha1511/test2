require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');

const authRoutes = require('./routes/auth');
const childrenRoutes = require('./routes/children');
const immunizationsRoutes = require('./routes/immunizations');
const growthRoutes = require('./routes/growth');
const activitiesRoutes = require('./routes/activities');
const appointmentsRoutes = require('./routes/appointments');
const dashboardRoutes = require('./routes/dashboard');
const bookmarksRoutes = require('./routes/bookmarks');
const contactRoutes = require('./routes/contact');
const adminRoutes = require('./routes/admin');
const usersRoutes = require('./routes/users');
const articlesRoutes = require('./routes/articles');
const quizzesRoutes = require('./routes/quizzes');
const feedbackRoutes = require('./routes/feedback');
const announcementsRoutes = require('./routes/announcements');
const { securityHeaders, sanitizeInput, authRateLimit } = require('./middleware/security');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/childa';

app.use(securityHeaders);
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '200kb' }));
app.use(sanitizeInput);
app.use(morgan('dev'));

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'CHILDA API',
    dbState: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

app.use('/api/auth', authRateLimit, authRoutes);
app.use('/api/children', childrenRoutes);
app.use('/api/immunizations', immunizationsRoutes);
app.use('/api/growth', growthRoutes);
app.use('/api/activities', activitiesRoutes);
app.use('/api/appointments', appointmentsRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/bookmarks', bookmarksRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/articles', articlesRoutes);
app.use('/api/quizzes', quizzesRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/announcements', announcementsRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
});

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log(`MongoDB connected: ${MONGODB_URI}`);
    app.listen(PORT, () => console.log(`CHILDA backend running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    console.error('Make sure MongoDB is running locally or update MONGODB_URI in .env');
    process.exit(1);
  });
