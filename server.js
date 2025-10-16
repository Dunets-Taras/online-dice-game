// 1. Імпортуємо необхідні модулі
const express = require('express');
const http = require('http'); // Вбудований модуль Node.js для HTTP
const { Server } = require('socket.io'); // Socket.IO для реального часу
const path = require('path'); // Вбудований модуль для роботи зі шляхами

// 2. Ініціалізуємо Express та HTTP-сервер
const app = express();
const server = http.createServer(app);

// 3. Ініціалізуємо Socket.IO, прив'язавши його до сервера
// Cors (CORS) потрібен для того, щоб дозволити підключення з фронтенду
const io = new Server(server, {
  cors: {
    origin: "*", // Дозволити будь-яке походження для простоти
    methods: ["GET", "POST"]
  }
});

// 4. Налаштовуємо Express, щоб він обслуговував статичні файли (index.html, CSS, JS)
// path.join(__dirname, '') вказує, що всі файли знаходяться у поточній папці
app.use(express.static(path.join(__dirname, '')));

// 5. Обробка підключень Socket.IO
io.on('connection', (socket) => {
  console.log('Поточний користувач підключився (Socket ID: ' + socket.id + ')');

  // !!! НОВА ЛОГІКА !!! Слухаємо подію 'diceRoll' від конкретного клієнта
  socket.on('diceRoll', (result) => {
    console.log(`Кидок від ${socket.id}: ${result}`);

    // Створюємо об'єкт даних, який будемо розсилати
    const rollData = {
      playerId: socket.id,
      result: result
    };

    // Розсилаємо подію 'newRoll' ВСІМ підключеним клієнтам (включно з тим, хто кинув)
    io.emit('newRoll', rollData);
  });

  // Обробка відключення користувача
  socket.on('disconnect', () => {
    console.log('Користувач відключився');
  });
});

// 6. Запускаємо сервер
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Сервер працює на http://localhost:${PORT}`);
});