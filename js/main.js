// js/main.js

// ==========================================
// ПРАКТИЧЕСКОЕ ЗАНЯТИЕ №16. МАССИВЫ
// ==========================================

console.log("--- ПЗ №16: Работа с массивами ---");

// 1. Перебор массива (цикл for)
console.log("1. Перебор через цикл for:");
for (let i = 0; i < products.length; i += 1) {
  // console.log(products[i].title); 
}

// 2. Перебор (for...of)
console.log("2. Перебор через for...of:");
for (const product of products) {
  // console.log(product.title);
}

// 3. Метод forEach
console.log("3. Метод forEach:");
products.forEach((product) => {
  // console.log(product.title);
});

// 4. Метод map (получаем массив названий)
const productTitles = products.map((product) => product.title);
console.log("4. Массив названий (map):", productTitles);

// 5. Метод find (поиск по ID)
const productById = products.find((product) => product.id === 11);
console.log("5. Найден товар с id=11 (find):", productById ? productById.title : "Не найден");

// ==========================================
// ФУНКЦИИ ПОИСКА, ФИЛЬТРАЦИИ И СОРТИРОВКИ
// ==========================================

function searchProducts(products, query) {
  const normalizedQuery = query.trim().toLowerCase();
  if (normalizedQuery === '') return products;
  return products.filter((product) => {
    return product.title.toLowerCase().includes(normalizedQuery);
  });
}
console.log("Поиск по слову 'Петуния':", searchProducts(products, 'Петуния'));

function filterProductsByCategory(products, category) {
  if (category === 'all') return products;
  return products.filter((product) => product.category === category);
}
console.log("Фильтр по категории 'flowers':", filterProductsByCategory(products, 'flowers'));

function filterAvailableProducts(products) {
  return products.filter((product) => product.isAvailable);
}
console.log("Товары в наличии:", filterAvailableProducts(products).length);

function sortProductsByPrice(products, direction = 'asc') {
  const productsCopy = [...products];
  if (direction === 'desc') {
    return productsCopy.sort((a, b) => b.price - a.price);
  }
  return productsCopy.sort((a, b) => a.price - b.price);
}
const sortedByPrice = sortProductsByPrice(products, 'asc');
console.log("Самый дешевый товар после сортировки:", sortedByPrice[0].title);

// ==========================================
// РАСЧЁТЫ
// ==========================================

function countAvailableProducts(products) {
  return products.filter((product) => product.isAvailable).length;
}

function calculateTotalPrice(products) {
  return products.reduce((sum, product) => sum + product.price, 0);
}

function calculateAveragePrice(products) {
  if (products.length === 0) return 0;
  const total = calculateTotalPrice(products);
  return Math.round(total / products.length);
}

// ВЫВОД РЕЗУЛЬТАТОВ НА СТРАНИЦУ (Блок перенесен в catalog.html)
const statsOutput = document.getElementById('js-stats-output');
if (statsOutput) {
  const totalCount = products.length;
  const availableCount = countAvailableProducts(products);
  const totalPrice = calculateTotalPrice(products);
  const avgPrice = calculateAveragePrice(products);

  const text = `Всего товаров в каталоге: ${totalCount}. Из них в наличии: ${availableCount}. Общая стоимость всех товаров: ${totalPrice} руб. Средняя цена товара: ${avgPrice} руб.`;
  statsOutput.textContent = text;
}

// Безопасный вывод сообщения из ПЗ 15 (Блок перенесен в catalog.html)
const messageElement = document.querySelector('.js-message');
if (messageElement) {
  messageElement.textContent = `Сообщение от JS: ${userInput}`;
}

// ==========================================
// ФИЛЬТРАЦИЯ ТОВАРОВ В КАТАЛОГЕ (DOM)
// ==========================================

const filterForm = document.querySelector('.filters-form');

if (filterForm) {
  filterForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Останавливаем перезагрузку страницы

    // Получаем выбранные категории
    const checkedCategories = Array.from(filterForm.querySelectorAll('input[name="category"]:checked')).map(cb => cb.value);
    
    // Получаем диапазон цен
    const priceFrom = Number(document.getElementById('price-from').value) || 0;
    const priceTo = Number(document.getElementById('price-to').value) || Infinity;

    // Получаем все карточки
    const cards = document.querySelectorAll('.product-card');

    cards.forEach(card => {
      const cardCategory = card.dataset.category;
      const cardPrice = Number(card.dataset.price);

      // Проверка категории
      // Если ничего не выбрано, показываем все
      let categoryMatch = checkedCategories.length === 0;

      // Сопоставляем value чекбокса и data-category
      if (checkedCategories.includes('veg') && cardCategory === 'vegetables') categoryMatch = true;
      if (checkedCategories.includes('flowers') && cardCategory === 'flowers') categoryMatch = true;
      
      // Проверка цены
      const priceMatch = cardPrice >= priceFrom && cardPrice <= priceTo;

      // Показываем или скрываем
      if (categoryMatch && priceMatch) {
        card.style.display = ''; 
      } else {
        card.style.display = 'none'; 
      }
    });
  });
}

// ==========================================
// РАНЕЕ НАПИСАННЫЙ КОД (Бургер, Модалка, Формы)
// ==========================================

const burgerBtn = document.querySelector('.burger');
const siteNav = document.querySelector('.site-nav');

if (burgerBtn && siteNav) {
  burgerBtn.addEventListener('click', () => {
    const isExpanded = burgerBtn.getAttribute('aria-expanded') === 'true';
    burgerBtn.setAttribute('aria-expanded', !isExpanded);
    siteNav.classList.toggle('is-active');
  });
}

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