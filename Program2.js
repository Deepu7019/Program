<!DOCTYPE html>
<html>
<head>
    <title>Student Information</title>
</head>
<body>
    <h2>Student Information Form</h2>

    <form action="/get" method="get">
        <h3>GET Method</h3>
        Name: <input name="name" required><br><br>
        Branch: <input name="branch" required><br><br>
        Semester: <input name="semester" required><br><br>
        <button>Submit GET</button>
    </form>

    <hr>

    <form action="/post" method="post">
        <h3>POST Method</h3>
        Name: <input name="name" required><br><br>
        Branch: <input name="branch" required><br><br>
        Semester: <input name="semester" required><br><br>
        <button>Submit POST</button>
    </form>
</body>
</html>

server.js

const express = require('express');
const app = express();
const port=4000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

function display(req, res, method) {
    const { name, branch, semester } = req.method === 'GET'
        ? req.query : req.body;

    res.send(`
        <h2>Student Information (${method})</h2>
        <p>Name: <b>${name}</b></p>
        <p>Branch: <u>${branch}</u></p>
        <p>Semester: ${semester}</p>
        <a href="/">Go Back</a>
    `);
}

app.get('/get', (req, res) => display(req, res, 'GET'));

app.post('/post', (req, res) => display(req, res, 'POST'));

app.listen(4000, () => console.log('Server running on port 4000'));
