const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Головний роут зі списком посилань на всі сторінки лабораторної роботи
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="uk">
        <head>
            <meta charset="utf-8">
            <title>Лабораторна робота №10 — Express.js Server</title>
            <style>
                body { font-family: Arial, sans-serif; background: #F8FAFC; color: #0F172A; padding: 40px; }
                .card { max-width: 560px; margin: 0 auto; background: #FFFFFF; padding: 24px 30px; border-radius: 8px; border: 1px solid #CBD5E1; }
                h1 { font-size: 20pt; margin-bottom: 16px; color: #1E3A8A; }
                ul { list-style: none; padding: 0; }
                li { margin-bottom: 12px; }
                a { display: block; padding: 12px 16px; background: #EFF6FF; color: #1D4ED8; text-decoration: none; font-weight: bold; border-radius: 6px; border: 1px solid #BFDBFE; }
                a:hover { background: #1D4ED8; color: #FFFFFF; }
            </style>
        </head>
        <body>
            <div class="card">
                <h1>Лабораторна робота №10 (Express.js)</h1>
                <p>Оберіть варіант адаптивної верстки макета:</p>
                <ul>
                    <li><a href="/float">1. Верстка за допомогою Float (/float)</a></li>
                    <li><a href="/flex">2. Верстка за допомогою Flexbox (/flex)</a></li>
                    <li><a href="/grid">3. Верстка за допомогою CSS Grid Layout (/grid)</a></li>
                </ul>
            </div>
        </body>
        </html>
    `);
});

app.get('/float', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'BukaltsevLab10-float.html'));
});

app.get('/flex', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'BukaltsevLab10-flex.html'));
});

app.get('/grid', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'BukaltsevLab10-grid.html'));
});

app.use((req, res) => {
    res.status(404).send('<h2>404 — Сторінку не знайдено</h2><p><a href="/">Повернутися на головну</a></p>');
});

app.listen(PORT, () => {
    console.log(`Сервер запущено за адресою: http://localhost:${PORT}`);
});