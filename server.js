const express = require('express');\nconst i18next = require('./language');
const sqlite3 = require('sqlite3').verbose();\nconst { setCache, getCache } = require('./cache');\nconst bcrypt = require('bcrypt');\nconst jwt = require('jsonwebtoken');
const path = require('path');

const app = express();
const db = new sqlite3.Database(':memory:'); // Utilizando um banco de dados em memória para exemplo

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));\n\nconst JWT_SECRET = 'your_jwt_secret';\nconst { notifyUser } = require('./notifications'); // Substitua pelo seu segredo

// Inicializar o banco de dados e criar a tabela de usuários
db.serialize(() => {
    db.run(`CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT UNIQUE, password TEXT)`);
});

app.post('/register', (req, res) => {\n    const errors = []; // Collect validation errors\n    if (!req.body.username || req.body.username.length < 3) {\n        errors.push('Nome de usuário deve ter pelo menos 3 caracteres.');\n    }\n    if (!req.body.password || req.body.password.length < 6) {\n        errors.push('A senha deve ter pelo menos 6 caracteres.');\n    }\n    if (errors.length) {\n        return res.status(400).json({ errors });\n    }
    const { username, password } = req.body;
    bcrypt.hash(password, 10, (err, hash) => {\n    if (err) {\n        res.status(500).json({ error: 'Erro ao registrar usuário.' });\n    } else {\n        db.run(`INSERT INTO users (username, password) VALUES (?, ?)`, [username, hash], function(err) {
        if (err) {
            res.status(400).json({ error: 'Usuário já existe.' });
        } else {
            res.status(201).json({ id: this.lastID });
        }
    });
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    db.get(`SELECT * FROM users WHERE username = ?`, [username], (err, row) => {\n    if (row) {\n        bcrypt.compare(password, row.password, (err, result) => {\n            if (result) {\n                const token = jwt.sign({ id: row.id }, JWT_SECRET);\n                res.json({ message: 'Login bem-sucedido!', token });\n            } else {\n                res.status(401).json({ error: 'Nome de usuário ou senha inválidos.' });\n            }\n        });\n    } else {\n        res.status(401).json({ error: 'Nome de usuário ou senha inválidos.' });\n    }
        if (row) {
            res.json({ message: 'Login bem-sucedido!' });
        } else {
            res.status(401).json({ error: 'Nome de usuário ou senha inválidos.' });
        }
    });
});

// Integrate export functionality\napp.post('/export', (req, res) => {\n    const data = req.body.data;\n    console.log('Data for export:', data);\n    if (req.body.format === 'csv') {\n        exportToCSV(data);\n    } else if (req.body.format === 'pdf') {\n        exportToPDF(data);\n    }\n    res.json({ message: 'Export completed' });\n});\n\napp.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});