const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/api/shows', (req, res) => {
  res.json([
    { id: 1, title: 'Hamilton', genre: 'Musical' },
    { id: 2, title: 'The Lion King', genre: 'Musical' }
  ]);
});

app.get('/api/today', (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  res.json({ date: today });
});

app.listen(port, () => {
  console.log(`Broadway backend listening at http://localhost:${port}`);
});