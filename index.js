const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/orders',  require('./routes/orders'));
app.use('/api/banners', require('./routes/banners'));
app.use('/api/offers',  require('./routes/offers'));

// Health check
app.get('/', (req, res) => res.json({ status: 'ok', app: 'zura-web-backend' }));

// Connect DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(process.env.PORT || 4000, () =>
      console.log(`🚀 Server running on port ${process.env.PORT || 4000}`)
    );
  })
  .catch(err => console.error('❌ DB Error:', err));