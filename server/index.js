const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load env vars from parent directory
dotenv.config({ path: '../.env' });

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/user', require('./routes/user'));
app.use('/api/plan', require('./routes/plan'));
app.use('/api/caption', require('./routes/caption'));
app.use('/api/progress', require('./routes/progress'));

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Postify API is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;


app.use(cors({
  origin: ["https://postify-frontend-gamma.vercel.app/"],
  credentials: true
}));
