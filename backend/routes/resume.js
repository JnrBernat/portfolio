const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');

router.get('/', (req, res) => {
  try {
    const dataPath = path.join(__dirname, '../data/resume.json');
    const raw = fs.readFileSync(dataPath, 'utf-8');
    res.json(JSON.parse(raw));
  } catch (err) {
    console.error('Error reading resume data:', err);
    res.status(500).json({ error: 'Failed to load resume data' });
  }
});

module.exports = router;
