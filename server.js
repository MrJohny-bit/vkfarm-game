// server.js

// Подключаем официальную библиотеку Telegram Bot API
const TelegramBot = require('node-telegram-bot-api');

// Токен твоего бота (полученный от @BotFather)
const botToken = '8949287318:AAHC0VZq_LYY8cPHYyhy10sqnb_Kbi-rtKQ'; // Вставь сюда свой токен

// Создаем экземпляр бота с поддержкой прокси
const bot = new TelegramBot(botToken, {
  polling: true,
  proxy: {
    host: 'proxy.fluxoria.it.com', // Укажи реальный хост прокси (например, proxy.example.com)
    port: 443,               // Стандартный порт для SOCKS5-прокси
    protocol: 'socks5'        // Обязательное значение 'socks5'
  }
});

// Обрабатываем команду /start
bot.onText(/\/start/, async (msg) => {
  // Получаем ID пользователя Telegram
  const userId = msg.from.id; // Это уникальный числовой ID пользователя

  // Проверяем, есть ли такой пользователь в базе данных
  const userRef = db.collection('users').doc(userId.toString()); // Обращаемся к документу с ID пользователя
  const snapshot = await userRef.get(); // Получаем данные из базы

  if (!snapshot.exists) {
    // Если пользователя нет, регистрируем нового
    await userRef.set({
      uid: userId, // Уникальный ID пользователя
      nickname: '', // Никнейм игрока (позже предложим выбрать)
      balance: 0, // Начальный баланс токенов
      progress: {} // Прогресс игрока (поля добавим позже)
    });

    // Сообщаем пользователю о регистрации
    bot.sendMessage(
      msg.chat.id,
      'Добро пожаловать в Агро-Империю!\nВы зарегистрированы.\nВаш уникальный ID: ' + userId
    );
  } else {
    // Если пользователь уже есть, загружаем его данные
    const userData = snapshot.data(); // Получаем данные пользователя из базы

    // Сообщаем пользователю о входе
    bot.sendMessage(
      msg.chat.id,
      `Привет, ${userData.nickname || 'Игрок'}!\nВаш баланс: ${userData.balance} токенов.`
    );
  }
});

// Подключаем библиотеку Express (наш каркас)
const express = require('express');
const app = express(); // Создаем экземпляр сервера
const PORT = 3000; // Порт, на котором будет работать сервер

// Подключаем Firebase
const db = require('./firebase');

// --- Маршрут №1: Главная страница ---
app.get('/', (req, res) => {
  res.send('<h1>🚀 Сервер запущен! База данных подключена!</h1>');
});

// Запуск сервера на порту 3000
app.listen(PORT, async () => {
  try {
    await db.collection('users').doc('test-user').set({ name: 'Test User' }); // Тестовая запись
    console.log(`Сервер работает на порте ${PORT}`);
  } catch (err) {
    console.error('Ошибка подключения к базе:', err);
  }
});