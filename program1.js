const express = require('express');
const app = express();
const port = 4000;

app.use(express.json());

let books = [
    { id: 1, title: 'Harry Potter', author: 'J.K. Rowling', price: 20 },
    { id: 2, title: 'Wings of Fire', author: 'A.P.J. Abdul Kalam', price: 15 }
];

app.post('/books', (req,res) => {
    books.push(req.body);
    res.send(books);
});

app.get('/books', (req,res) => res.send(books));

app.put('/books/:id', (req,res) => {
    let b = books.find(x => x.id == req.params.id);
    if(b) Object.assign(b,req.body);
    res.send(b || 'Book not found');
});

app.delete('/books/:id', (req,res) => {
    books = books.filter(b => b.id != req.params.id);
    res.send(books);
});

app.listen(4000, () => console.log('Server running on port 4000'));
