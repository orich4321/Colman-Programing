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
  if (!fs.existsSync(PROGRESS_FILE)) {
    fs.writeFileSync(PROGRESS_FILE, JSON.stringify({}));
  }
  res.json(JSON.parse(fs.readFileSync(PROGRESS_FILE, 'utf8')));
});

app.post('/api/progress', (req, res) => {
  fs.writeFileSync(PROGRESS_FILE, JSON.stringify(req.body, null, 2));
  res.json({ ok: true });
});

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
