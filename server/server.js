require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Admin = require('./models/Admin');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/redcherry')
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB Connection Error:', err));

// Routes
app.post('/api/admin/login', async (req, res) => {
  try {
    const { adminId, passcode } = req.body;

    if (!adminId || !passcode) {
      return res.status(400).json({ success: false, message: 'Admin ID and passcode are required.' });
    }

    // In a real application, you would use bcrypt to compare hashed passwords
    const admin = await Admin.findOne({ adminId, passcode });

    if (admin) {
      return res.json({ success: true, message: 'Authentication successful', admin: { id: admin.adminId, role: admin.role } });
    } else {
      return res.status(401).json({ success: false, message: 'Authentication failed. Invalid Admin ID or Passcode.' });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Internal server error.' });
  }
});

// Admin Seeder Endpoint (For easy testing during development)
app.get('/api/admin/seed', async (req, res) => {
  try {
    const existing = await Admin.countDocuments();
    if (existing > 0) {
      return res.json({ message: 'Database already seeded with admins.' });
    }

    await Admin.create([
      { adminId: 'ADMIN-001', passcode: 'system2026', role: 'admin' },
      { adminId: 'ADMIN-MASTER', passcode: 'cherry_admin!', role: 'superadmin' }
    ]);
    
    res.json({ message: '✅ Successfully seeded initial test admins.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
