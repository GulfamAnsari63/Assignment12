require('dotenv').config(); // 
const express = require('express'); 
const mongoose = require('mongoose'); 
const studentRoutes = require('./routes/studentRoutes'); 

const app = express(); 

// Middleware to parse JSON payloads
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routing API mount point
app.use('/students', studentRoutes);

// Root route placeholder
app.get('/', (req, res) => {
  res.send('Welcome to the Student CRUD API. Use /students to interact with records.');
});

// MongoDB Connection & Server Launch
const PORT = process.env.PORT || 6900;
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB successfully! 🎉');
    app.listen(PORT, () => {
      console.log(`Server is happily running on port ${PORT} 🚀`);
    });
  })
  .catch((err) => {
    console.error('Database connection failed stringently:', err.message);
  });