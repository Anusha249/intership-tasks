// server.js

const express = require('express');
const app = express();

// Middleware to parse JSON
app.use(express.json());

/* ---------------- HOME ROUTE ---------------- */

app.get('/', (req, res) => {
    res.send('Welcome to Library Server');
});

/* ---------------- BOOKS ROUTES ---------------- */

// Get all books
app.get('/books', (req, res) => {
    res.send('List of all books');
});

// Add new book
app.post('/books', (req, res) => {
    res.send('Add a new book');
});

// Get book by ID
app.get('/books/:id', (req, res) => {
    res.send(`Details of book with ID: ${req.params.id}`);
});

// Update book by ID
app.put('/books/:id', (req, res) => {
    res.send(`Update book with ID: ${req.params.id}`);
});

// Delete book by ID
app.delete('/books/:id', (req, res) => {
    res.send(`Delete book with ID: ${req.params.id}`);
});

/* ---------------- AUTHORS ROUTES ---------------- */

// Get all authors
app.get('/authors', (req, res) => {
    res.send('List of all authors');
});

// Add new author
app.post('/authors', (req, res) => {
    res.send('Add a new author');
});

// Get author by ID
app.get('/authors/:id', (req, res) => {
    res.send(`Details of author with ID: ${req.params.id}`);
});

// Update author by ID
app.put('/authors/:id', (req, res) => {
    res.send(`Update author with ID: ${req.params.id}`);
});

// Delete author by ID
app.delete('/authors/:id', (req, res) => {
    res.send(`Delete author with ID: ${req.params.id}`);
});

/* ---------------- START SERVER ---------------- */

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});