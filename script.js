// 1. Отримуємо посилання на елементи з index.html
const rollButton = document.getElementById('rollButton');
const latestRollDisplay = document.getElementById('latestRoll');
const resultsList = document.getElementById('resultsList'); // Отримали список для результатів

// 2. Ініціалізуємо підключення Socket.IO
// Якщо не вказати адресу, він автоматично підключиться до сервера, звідки завантажено сторінку (localhost:3000)
const socket = io();

// 3. Функція, що надсилає кидок кубика на сервер
function sendRollToServer() {
  // 1. Генеруємо випадкове число від 1 до 6
  const rollResult = Math.floor(Math.random() * 6) + 1;

  // 2. Оновлюємо локальний дисплей, щоб гравець бачив свій результат миттєво
  latestRollDisplay.textContent = `Ваш останній кидок: ${rollResult}`;

  // 3. Надсилаємо подію на сервер. 
  // Назва події: 'diceRoll', Дані: rollResult (число)
  socket.emit('diceRoll', rollResult);
}

// 4. Слухаємо подію 'newRoll' від сервера
// Слухаємо подію 'newRoll' від сервера
socket.on('newRoll', (data) => {
    // data містить { playerId: '...', result: 5 }

    // Визначаємо, чий це кидок
    const isMyRoll = data.playerId === socket.id;
    
    // Беремо лише перші 4 символи ID для простоти відображення
    const displayId = data.playerId.substring(0, 4);

    // Створюємо новий елемент списку
    const listItem = document.createElement('li');
    
    // Додаємо клас, щоб виділити власний кидок (це необов'язково, але покращує UX)
    if (isMyRoll) {
        listItem.classList.add('my-roll'); 
    }
    
    // Форматуємо текст з ID користувача та результатом
    // Додамо позначку "Ви" для власного кидка
    const playerLabel = isMyRoll ? `Ви (${displayId})` : `Гравець (${displayId})`;
    
    listItem.textContent = `${playerLabel} кинув: ${data.result} 🎲`; 
    
    // Додаємо його на початок списку (найновіший результат зверху)
    resultsList.prepend(listItem);
});


// 5. Прив'язуємо функцію відправки до події "click" на кнопці
// Тепер кнопка викликає sendRollToServer, а не rollDice
rollButton.addEventListener('click', sendRollToServer);

console.log("Клієнтський скрипт Socket.IO завантажено.");