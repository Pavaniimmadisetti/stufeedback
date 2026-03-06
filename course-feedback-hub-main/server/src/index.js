const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const studentsRoutes = require('./routes/students');
const facultyRoutes = require('./routes/faculty');
const coursesRoutes = require('./routes/courses');
const formsRoutes = require('./routes/forms');
const responsesRoutes = require('./routes/responses');
const targetsRoutes = require('./routes/targets');
const { ensureDefaultAdmin } = require('./utils/ensureAdmin');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentsRoutes);
app.use('/api/faculty', facultyRoutes);
app.use('/api/courses', coursesRoutes);
app.use('/api/forms', formsRoutes);
app.use('/api/responses', responsesRoutes);
app.use('/api/targets', targetsRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

async function startServer() {
  try {
    await ensureDefaultAdmin();
    console.log('Default admin reset/ensured on startup: admin@college.edu / admin123');
  } catch (error) {
    console.error('Failed to ensure default admin on startup:', error.message);
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`API available at http://localhost:${PORT}/api`);
  });
}

startServer();
