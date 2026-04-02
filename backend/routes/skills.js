const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');

router.get('/', (req, res) => {
  try {
    const dataPath = path.join(__dirname, '../data/skills.json');
    const raw = fs.readFileSync(dataPath, 'utf-8');
    const data = JSON.parse(raw);
    const { domain } = req.query;
    const result = domain ? data.filter((g) => g.domain === domain) : data;
    res.json(result);
  } catch (err) {
    console.error('Error reading skills data:', err);
    res.status(500).json({ error: 'Failed to load skills data' });
  }
});

module.exports = router;
