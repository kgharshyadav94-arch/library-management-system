const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

const DATA_FILE = path.join(__dirname, 'books.json');

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/api/books', (req, res) => {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, '[]');
  }
  const books = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  res.json(books);
});

app.post('/api/books', (req, res) => {
  const books = fs.existsSync(DATA_FILE)
    ? JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'))
    : [];
  books.push(req.body);
  fs.writeFileSync(DATA_FILE, JSON.stringify(books, null, 2));
  res.status(201).json({ message: 'Book added', book: req.body });
});

app.listen(PORT, () => {
});
 