const express = require('express');
const bodyParser = require('body-parser');
const conn = require('./db');
const app = express();

// Body parser middleware
app.use(bodyParser.urlencoded({ extended: false }));

// Set view engine
app.set('view engine', 'ejs');

// Serve static files (CSS)
app.use(express.static("public"));

// Home Page Route
app.get('/', (req, res) => {
    conn.query("SELECT * FROM students", (err, result) => {
        if (err) throw err;
        res.render('index', { students: result });
    });
});

// Form Submission Route
app.post('/add', (req, res) => {
    const { name, roll, dept, year } = req.body;
    const sql = "INSERT INTO students (name, roll_no, department, year) VALUES (?, ?, ?, ?)";
    conn.query(sql, [name, roll, dept, year], (err) => {
        if (err) throw err;
        res.redirect('/');
    });
});

app.listen(3000, () => {
    console.log("Server started at http://localhost:3000");
});
