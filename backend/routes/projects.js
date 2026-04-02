const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');

router.get('/', (req, res) => {
  try {
    const dataPath = path.join(__dirname, '../data/projects.json');
    const raw = fs.readFileSync(dataPath, 'utf-8');
    const data = JSON.parse(raw);
    res.json(data);
  } catch (err) {
    console.error('Error reading projects data:', err);
    res.status(500).json({ error: 'Failed to load projects data' });
  }
});

router.get('/featured', (req, res) => {
  try {
    const dataPath = path.join(__dirname, '../data/projects.json');
    const raw = fs.readFileSync(dataPath, 'utf-8');
    const data = JSON.parse(raw);
    const featured = data.filter((p) => p.featured);
    res.json(featured);
  } catch (err) {
    console.error('Error reading projects data:', err);
    res.status(500).json({ error: 'Failed to load projects data' });
  }
});

module.exports = router;
