require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/User');
const Task = require('./models/Task');

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error(err));

// Subtask 4.1: Create User
app.post('/users', async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
});

// Subtask 4.1: Create Task for a User
app.post('/tasks', async (req, res) => {
  const task = await Task.create(req.body);
  res.json(task);
});

// Subtask 4.3: Fetch Tasks and POPULATE User data
app.get('/tasks', async (req, res) => {
  // .populate('userId') replaces the ID with the actual User object
  const tasks = await Task.find().populate('userId');
  res.json(tasks);
});

app.listen(process.env.PORT, () => console.log(`🚀 Server on ${process.env.PORT}`));