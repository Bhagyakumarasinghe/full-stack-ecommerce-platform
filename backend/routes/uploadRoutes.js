const express = require('express');
const router = express.Router();
const path = require('path');
const upload = require('../middleware/upload');
const { protect } = require('../middleware/auth');
const { admin } = require('../middleware/adminAuth');

router.post('/', protect, admin, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }
  const imageUrl = `/${req.file.path.replace(/\\/g, '/')}`;
  res.json({ message: 'Image uploaded successfully', image: imageUrl });
});

module.exports = router;
