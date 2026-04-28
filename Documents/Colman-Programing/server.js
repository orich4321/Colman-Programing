const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const PROGRESS_FILE = path.join(__dirname, 'progress.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/content', express.static(path.join(__dirname, 'content')));

app.get('/api/progress', (req, res) => {
  try {
    if (!fs.existsSync(PROGRESS_FILE)) {
      fs.writeFileSync(PROGRESS_FILE, JSON.stringify({}));
    }
    res.json(JSON.parse(fs.readFileSync(PROGRESS_FILE, 'utf8')));
  } catch (err) {
    console.error('Error reading progress:', err);
    res.status(500).json({ error: 'Failed to read progress' });
  }
});

app.post('/api/progress', (req, res) => {
  try {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({ error: 'Body must be a JSON object' });
    }
    fs.writeFileSync(PROGRESS_FILE, JSON.stringify(req.body, null, 2));
    res.json({ ok: true });
  } catch (err) {
    console.error('Error writing progress:', err);
    res.status(500).json({ error: 'Failed to write progress' });
  }
});

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
