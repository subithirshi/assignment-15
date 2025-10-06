// server.js

const express = require('express');
const app = express();

// Middleware to parse JSON bodies (optional for PUT/POST)
app.use(express.json());

// GET /dashboard
app.get('/dashboard', (req, res) => {
  res.send('Welcome user');
});

// POST /add-product
app.post('/add-product', (req, res) => {
  res.send('Product added');
});

// PUT /edit-product
app.put('/edit-product', (req, res) => {
  res.send('Product updated');
});

// DELETE /delete-product
app.delete('/delete-product', (req, res) => {
  res.send('Product Deleted');
});

// Start the server on port 3001
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
