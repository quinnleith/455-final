const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const https = require('https');
const fs = require('fs');

const app = express();
app.use(express.json());

// Initialize SQLite Database in memory
const db = new sqlite3.Database(':memory:');

db.serialize(() => {
    db.run("CREATE TABLE contacts (id INTEGER PRIMARY KEY, name TEXT, email TEXT)");
    const stmt = db.prepare("INSERT INTO contacts (name, email) VALUES (?, ?)");
    // 10 Sample Entries for Step 2
    for (let i = 1; i <= 10; i++) {
        stmt.run(`Contact ${i}`, `contact${i}@example.com`);
    }
    stmt.finalize();
});

// CRUD Operations
app.get('/contacts', (req, res) => {
    db.all("SELECT * FROM contacts", [], (err, rows) => res.json(rows));
});

app.post('/contacts', (req, res) => {
    const { name, email } = req.body;
    db.run("INSERT INTO contacts (name, email) VALUES (?, ?)", [name, email], function(err) {
        res.status(201).json({ id: this.lastID });
    });
});

// HTTPS Setup using your server.pem
const options = { 
    cert: fs.existsSync('server.pem') ? fs.readFileSync('server.pem') : null 
};

if (require.main === module && options.cert) {
    https.createServer(options, app).listen(443, () => {
        console.log('HTTPS Server running on port 443');
    });
} else if (require.main === module) {
    console.log("Certificate not found. Run app with 'node index.js' for HTTP testing.");
    app.listen(3000, () => console.log('HTTP running on 3000'));
}

module.exports = app;