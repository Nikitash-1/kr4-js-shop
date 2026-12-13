// js/data.js

// Массив товаров (15 штук)
const products = [
  { id: 1, title: "Свекла жёлтая", category: "vegetables", price: 1000, discountPercent: 0, rating: 4.5, isAvailable: true },
  { id: 2, title: "Свекла цилиндр", category: "vegetables", price: 1500, discountPercent: 0, rating: 4.2, isAvailable: true },
  { id: 3, title: "Свекла ванильная", category: "vegetables", price: 2000, discountPercent: 5, rating: 4.0, isAvailable: false },
  { id: 4, title: "Кохин Нефрит", category: "vegetables", price: 2500, discountPercent: 0, rating: 4.7, isAvailable: true },
  { id: 5, title: "Эшшольция Мираж", category: "flowers", price: 3000, discountPercent: 10, rating: 4.9, isAvailable: true },
  { id: 6, title: "Дайкон Алмаз", category: "vegetables", price: 3500, discountPercent: 0, rating: 4.1, isAvailable: true },
  { id: 7, title: "Перец сладкий Пилот F1", category: "vegetables", price: 250, discountPercent: 10, rating: 4.6, isAvailable: true },
  { id: 8, title: "Томат Джек Пот F1", category: "vegetables", price: 300, discountPercent: 5, rating: 4.4, isAvailable: true },
  { id: 9, title: "Томат черри Краски F1", category: "vegetables", price: 350, discountPercent: 0, rating: 4.8, isAvailable: true },
  { id: 10, title: "Капуста Долорес F1", category: "vegetables", price: 220, discountPercent: 0, rating: 4.3, isAvailable: true },
  { id: 11, title: "Петуния Шок Вэйв Ред", category: "flowers", price: 400, discountPercent: 15, rating: 4.8, isAvailable: true },
  { id: 12, title: "Петуния Изи Вэйв Роуз Фьюжн", category: "flowers", price: 450, discountPercent: 10, rating: 4.7, isAvailable: true },
  { id: 13, title: "Баклажан Космос F1", category: "vegetables", price: 150, discountPercent: 0, rating: 4.5, isAvailable: true },
  { id: 14, title: "Лук порей Победитель", category: "vegetables", price: 200, discountPercent: 0, rating: 4.2, isAvailable: true },
  { id: 15, title: "Баклажан Катана F1", category: "vegetables", price: 180, discountPercent: 0, rating: 4.6, isAvailable: false }
];

// Переменная для демонстрации безопасного вывода (ПЗ №15)
const userInput = "Петуния <img src='x' onerror='alert(\"в спецэффектах\")'> F1";