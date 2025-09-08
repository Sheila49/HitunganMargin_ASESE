const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 6416;

app.use(express.json());

// folder public (biar bisa akses index.html dan style.css)
app.use(express.static(__dirname));

// file untuk simpan data
const dataFile = path.join(__dirname, 'data.json');
const titleFile = path.join(__dirname, 'title.json'); // <<== file untuk judul

// ==================== DATA ====================
// GET data terakhir
app.get('/api/data', (req, res) => {
  if (fs.existsSync(dataFile)) {
    const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    res.json(data);
  } else {
    res.json({});
  }
});

// POST simpan data baru
app.post('/api/data', (req, res) => {
  fs.writeFileSync(dataFile, JSON.stringify(req.body, null, 2));
  res.json({ message: 'Data saved successfully' });
});

// ==================== TITLE ====================
// GET title
app.get('/api/title', (req, res) => {
  if (fs.existsSync(titleFile)) {
    const data = JSON.parse(fs.readFileSync(titleFile, 'utf8'));
    res.json(data);
  } else {
    res.json({ title: "Masukkan Title" });
  }
});

// POST simpan title
app.post('/api/title', (req, res) => {
  fs.writeFileSync(titleFile, JSON.stringify(req.body, null, 2));
  res.json({ message: 'Title saved successfully' });
});

// === ini penting supaya index.html muncul di localhost ===
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
