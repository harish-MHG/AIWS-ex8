const express = require('express');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'eventdb',
    waitForConnections: true,
    connectionLimit: 10,
});

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

function normalizeEvents(events) {
    if (!events) {
        return [];
    }
    if (Array.isArray(events)) {
        return events;
    }
    return [events];
}

app.post('/register', async(req, res) => {
    const regno = (req.body.regno || '').trim();
    const name = (req.body.name || '').trim();
    const selectedEvents = normalizeEvents(req.body.events).map((e) => e.trim()).filter(Boolean);

    if (!regno || !name) {
        return res.status(400).send('<h2 class="error">Register Number and Name are required.</h2><a href="/">Back</a>');
    }

    if (selectedEvents.length === 0) {
        return res.status(400).send('<h2 class="error">Please select at least one event.</h2><a href="/">Back</a>');
    }

    if (selectedEvents.length > 3) {
        return res.status(400).send('<h2 class="error">You can select a maximum of 3 events.</h2><a href="/">Back</a>');
    }

    try {
        const eventsCsv = selectedEvents.join(', ');
        await pool.execute('INSERT INTO registrations (regno, name, events) VALUES (?, ?, ?)', [regno, name, eventsCsv]);

        return res.send(`
      <link rel="stylesheet" href="/style.css" />
      <main class="card">
        <h1>Registration Successful</h1>
        <div class="result">
          <p><strong>Register Number:</strong> ${regno}</p>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Events:</strong> ${eventsCsv}</p>
        </div>
        <p><a href="/">Register Another</a></p>
        <p><a href="/admin.html">Go to Admin Search</a></p>
      </main>
    `);
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).send('<h2 class="error">Duplicate registration: this Register Number already exists.</h2><a href="/">Back</a>');
        }
        console.error('Registration error:', error);
        return res.status(500).send('<h2 class="error">Internal Server Error</h2><a href="/">Back</a>');
    }
});

app.get('/admin/search', async(req, res) => {
    const regno = (req.query.regno || '').trim();

    if (!regno) {
        return res.status(400).send('<h2 class="error">Register Number is required.</h2><a href="/admin.html">Back</a>');
    }

    try {
        const [rows] = await pool.execute('SELECT regno, name, events FROM registrations WHERE regno = ?', [regno]);

        if (rows.length === 0) {
            return res.send(`
        <link rel="stylesheet" href="/style.css" />
        <main class="card">
          <h1>Search Result</h1>
          <p class="error">No registration found for Register Number: ${regno}</p>
          <p><a href="/admin.html">Search Again</a></p>
        </main>
      `);
        }

        const student = rows[0];
        return res.send(`
      <link rel="stylesheet" href="/style.css" />
      <main class="card">
        <h1>Search Result</h1>
        <div class="result">
          <p><strong>Register Number:</strong> ${student.regno}</p>
          <p><strong>Name:</strong> ${student.name}</p>
          <p><strong>Events:</strong> ${student.events}</p>
        </div>
        <p><a href="/admin.html">Search Again</a></p>
      </main>
    `);
    } catch (error) {
        console.error('Search error:', error);
        return res.status(500).send('<h2 class="error">Internal Server Error</h2><a href="/admin.html">Back</a>');
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});