const express = require('express');
const app = express();
const port = 4000;

app.use(express.json());

let books = [
    { id: 1, title: 'Harry Potter', author: 'J.K. Rowling', price: 20 },
    { id: 2, title: 'Wings of Fire', author: 'A.P.J. Abdul Kalam', price: 15 }
];

app.get('/books', (req, res) => {
    res.json(books);
});

app.post('/books', (req, res) => {
    books.push({ id: books.length + 1, ...req.body });
    res.json(books);
});

app.put('/books/:id', (req, res) => {
    let book = books.find(b => b.id == req.params.id);
    if (book) {
        Object.assign(book, req.body);
        res.json(book);
    } else {
        res.send('Book not found');
    }
});

app.delete('/books/:id', (req, res) => {
    books = books.filter(b => b.id != req.params.id);
    res.json({ message: 'Book deleted successfully', books });
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
