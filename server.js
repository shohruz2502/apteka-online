const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;
const publicDir = path.join(__dirname, 'public');

// Мидлвары
app.use(express.json());
app.use(cors());

// Явная отдача tests.xml с правильным заголовком UTF-8 XML
app.get('/tests.xml', (req, res) => {
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.sendFile(path.join(publicDir, 'tests.xml'));
});

// Статические файлы из папки public
app.use(express.static(publicDir));

// Проверка работоспособности сервера
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Для всех остальных маршрутов отдаем index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(publicDir, 'Тестҳо — 6 фан.html'));
});

module.exports = app;

if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}
