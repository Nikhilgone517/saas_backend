const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { connectDB, sequelize } = require('./config/db');

// Import Models for Relationships
const User = require('./models/User');
const Task = require('./models/Task');

const app = express();

app.use(cors());
app.use(express.json()); 

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes')); // <-- NEW

app.get('/', (req, res) => {
  res.send('API is running...');
});

// --- DEFINE DATABASE RELATIONSHIPS ---
// A User has many Tasks. If a User is deleted, delete their tasks too (CASCADE).
User.hasMany(Task, { foreignKey: 'userId', onDelete: 'CASCADE' });
Task.belongsTo(User, { foreignKey: 'userId' });

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  await connectDB(); 
  
  await sequelize.sync({ alter: true });
  console.log('✅ Database models synced');
});