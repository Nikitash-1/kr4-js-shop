// js/main.js

// ==========================================
// 1. ПОДКЛЮЧЕНИЕ КОНСОЛИ И ПРОВЕРКА
// ==========================================
console.log("JavaScript успешно подключён!");
console.warn("Это предупреждение в консоли.");
console.error("Это имитация ошибки (для проверки консоли).");

// ==========================================
// 2. ФУНКЦИИ ОБРАБОТКИ ДАННЫХ (по методичке)
// ==========================================

// Функция форматирования цены
function formatPrice(price) {
  return `${price} руб.`;
}

// Функция расчёта размера скидки в рублях
function calculateDiscount(price, discountPercent) {
  return (price * discountPercent) / 100;
}

// Функция определения статуса наличия
function getProductStatus(isAvailable) {
  // Используем тернарный оператор для краткости
  return isAvailable ? "В наличии" : "Нет в наличии";
}

// Функция формирования краткого описания
function getShortDescription(productObj) {
  const discountValue = calculateDiscount(productObj.price, productObj.discountPercent);
  const finalPrice = productObj.price - discountValue;
  const status = getProductStatus(productObj.isAvailable);

  return `Товар: ${productObj.title}. Цена со скидкой: ${formatPrice(finalPrice)}. Статус: ${status}.`;
}

// ==========================================
// 3. ВЫВОД РЕЗУЛЬТАТОВ ФУНКЦИЙ В КОНСОЛЬ
// ==========================================
console.log("--- Результаты работы функций ---");
console.log("Форматирование цены:", formatPrice(product.price));
console.log("Размер скидки:", formatPrice(calculateDiscount(product.price, product.discountPercent)));
console.log("Статус товара:", getProductStatus(product.isAvailable));
console.log("Краткое описание:", getShortDescription(product));

// Проверка логических операторов (цена > 0 И товар в наличии)
const canBuy = product.price > 0 && product.isAvailable;
console.log("Можно ли купить товар:", canBuy);

// ==========================================
// 4. БЕЗОПАСНЫЙ ВЫВОД НА СТРАНИЦУ
// ==========================================
const messageElement = document.querySelector('.js-message');

if (messageElement) {
  // БЕЗОПАСНЫЙ СПОСОБ: textContent вставляет данные как обычный текст.
  // Теги <img> или <script> не выполнятся, они будут показаны как текст.
  messageElement.textContent = `Сообщение от JS: ${userInput}`;
  
  // Если раскомментировать код ниже, сработает XSS-атака (появится alert):
  // messageElement.innerHTML = `Сообщение от JS: ${userInput}`;
}

// ==========================================
// 5. РАНЕЕ НАПИСАННЫЙ КОД (Бургер, Модалка, Валидация)
// ==========================================

// --- Бургер-меню ---
const burgerBtn = document.querySelector('.burger');
const siteNav = document.querySelector('.site-nav');

if (burgerBtn && siteNav) {
  burgerBtn.addEventListener('click', () => {
    const isExpanded = burgerBtn.getAttribute('aria-expanded') === 'true';
    burgerBtn.setAttribute('aria-expanded', !isExpanded);
    siteNav.classList.toggle('is-active');
  });
}

// --- Фикс фильтра при ресайзе ---
const filterWrapper = document.querySelector('.filter-wrapper');
if (filterWrapper) {
  const checkFilterWidth = () => {
    if (window.innerWidth >= 1024) {
      filterWrapper.setAttribute('open', '');
    }
  };
  window.addEventListener('resize', checkFilterWidth);
  checkFilterWidth();
}

// --- Модальное окно заказа ---
const orderDialog = document.getElementById('order-dialog');
const orderButtons = document.querySelectorAll('.product-card__button');
const closeDialogButton = document.getElementById('close-order-dialog');
const selectedProductInput = document.getElementById('selected-product');

let lastFocusedElement = null;

orderButtons.forEach((button) => {
  button.addEventListener('click', () => {
    lastFocusedElement = button;
    const productName = button.dataset.product;

    if (selectedProductInput) {
      selectedProductInput.value = productName;
    }

    if (orderDialog) {
      orderDialog.showModal();
    }
  });
});

function restoreFocus() {
  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

if (closeDialogButton && orderDialog) {
  closeDialogButton.addEventListener('click', () => {
    orderDialog.close();
  });
}

if (orderDialog) {
  orderDialog.addEventListener('close', restoreFocus);
}

// --- Отправка формы ---
const orderForm = document.getElementById('order-form');
const successMessage = document.getElementById('success-message');

if (orderForm) {
  orderForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formElements = Array.from(orderForm.elements);

    formElements.forEach((element) => {
      if (element.willValidate) {
        element.removeAttribute('aria-invalid');
      }
    });

    if (!orderForm.checkValidity()) {
      formElements.forEach((element) => {
        if (element.willValidate && !element.checkValidity()) {
          element.setAttribute('aria-invalid', 'true');
        }
      });
      orderForm.reportValidity();
      return;
    }

    if (successMessage) {
      successMessage.hidden = false;
      successMessage.focus();
    }

    orderForm.reset();
    if (orderDialog) {
      orderDialog.close();
    }
  });
}