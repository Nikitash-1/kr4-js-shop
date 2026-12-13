// js/data.js

// Объект товара (по методичке)
const product = {
  id: 1,
  title: "Петуния Шок Вэйв Ред",
  category: "flowers",
  price: 400,
  discountPercent: 15,
  rating: 4.8,
  isAvailable: true
};

// Переменная для демонстрации безопасного вывода (имитация ввода пользователя)
// Если вставить это через innerHTML, скрипт сработает (XSS-атака).
// Если через textContent — выведется просто как текст.
const userInput = "Петуния <img src='x' onerror='alert(\"в спецэффектах\")'> F1";

// Выводим объект в консоль в виде таблицы для удобства
console.log("Данные товара загружены:");
console.table(product);