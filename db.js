const mysql = require('mysql');

const conn = mysql.createConnection({
    host: "localhost",
    user: "root",           // your MySQL username
    password: "",           // your MySQL password
    database: "student_db"  // your database name
});

conn.connect((err) => {
    if (err) throw err;
    console.log("✅ MySQL Connected");
});

module.exports = conn;
