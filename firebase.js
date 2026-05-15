// firebase.js

// Подключаем библиотеку Firebase Admin SDK
const admin = require('firebase-admin');

// Загружаем приватный ключ из файла .json
require('dotenv').config();
const serviceAccount = require(process.env.SERVICE_ACCOUNT_KEY_PATH);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: process.env.FIREBASE_DATABASE_URL // Здесь будет ссылка на твой проект
});

module.exports = admin.firestore();
