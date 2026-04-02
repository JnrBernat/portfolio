const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');

router.get('/', (req, res) => {
  try {
    const dataPath = path.join(__dirname, '../data/about.json');
    const raw = fs.readFileSync(dataPath, 'utf-8');
    const data = JSON.parse(raw);
    res.json(data);
  } catch (err) {
    console.error('Error reading about data:', err);
    res.status(500).json({ error: 'Failed to load about data' });
  }
});

module.exports = router;
